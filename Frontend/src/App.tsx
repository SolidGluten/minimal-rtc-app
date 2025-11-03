import { useEffect, useRef, useState } from "react";
import Button from "./components/button";
import socket from "./lib/socket";

const iceServers = [
  { urls: "stun:stun.l.google.com:19302" },
];

export default function App() {
  const peerConnection = useRef<RTCPeerConnection>(null);

  const localStream = useRef<MediaStream | null>(null);
  const remoteStream = useRef<MediaStream | null>(null);

  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);

  const [room, setRoom] = useState<string>("123");
  const [isReady, setReady] = useState<boolean>(false);

  const getMedias = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
    });

    localStream.current = stream;
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream;
    }
  };

  const joinRoom = () => {
    socket.emit("join-room", { room });
    setReady(true);
  };

  const createOffer = async () => {
    if (!peerConnection) return;

    const offer = await peerConnection.current?.createOffer();
    await peerConnection.current?.setLocalDescription(offer);

    socket.emit("offer", { sdp: offer });
    console.log("Created Offer");
  };

  const createAnswer = async (offer: RTCSessionDescriptionInit) => {
    if (!peerConnection || !offer) return;

    await peerConnection.current?.setRemoteDescription(offer);
    const answer = await peerConnection.current?.createAnswer();
    await peerConnection.current?.setLocalDescription(answer);

    socket.emit("answer", { sdp: answer });
    console.log("Created Answer");
  };

  const receiveAnswer = async (answer: RTCSessionDescriptionInit) => {
    if (!peerConnection || !answer) return;

    await peerConnection.current?.setRemoteDescription(answer);
    console.log("Answer Received");
  };

  const receiveCandidate = async (candidate: any) => {
    if (!peerConnection) return;

    await peerConnection.current?.addIceCandidate(candidate);
    console.log("Candidate Received");
  };

  const createPeerConnection = async () => {
    // Creates a new RTC connection
    const pc = new RTCPeerConnection({
      iceServers,
    });
    if (localStream.current) {
      localStream.current
        .getTracks()
        .forEach((track) => pc.addTrack(track, localStream.current!));
    }

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", {
          candidate: event.candidate,
        });
      }
    };

    pc.ontrack = (event) => {
      if (event.streams && remoteVideoRef.current) {
        const [remoteStream] = event.streams;
        remoteVideoRef.current.srcObject = remoteStream;
      }
    };

    peerConnection.current = pc;
  };

  const initalizeRoom = async () => {
    await getMedias();
    await createPeerConnection();
  };

  useEffect(() => {
    initalizeRoom();
  }, []);

  useEffect(() => {
    if (isReady && peerConnection.current) {
      createOffer();

      socket.on("offer", ({ sdp }) => {
        createAnswer(sdp);
      });

      socket.on("answer", ({ sdp }) => {
        receiveAnswer(sdp);
      });

      socket.on("ice-candidate", ({ candidate }) => {
        receiveCandidate(candidate);
      });
    }
  }, [isReady]);

  return (
    <div>
      <div className="flex flex-row gap-10">
        <video ref={localVideoRef} className="w-full" autoPlay muted />
        <video ref={remoteVideoRef} className="w-full" autoPlay muted />
      </div>

      <div className="w-full flex justify-center mt-10">
        <Button onClick={joinRoom}>Join Room</Button>
      </div>
    </div>
  );
}
