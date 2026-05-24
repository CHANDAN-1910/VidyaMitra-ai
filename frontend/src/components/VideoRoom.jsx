import Peer from "simple-peer";

import {
  useEffect,
  useRef,
  useState
} from "react";

export default function VideoRoom() {

  const videoRef = useRef();

  useEffect(() => {

    navigator.mediaDevices
      .getUserMedia({
        video: true,
        audio: true
      })
      .then((stream) => {

        videoRef.current.srcObject = stream;

      });

  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
    />
  );
}