interface BallProps {
  translate: number;
}

export default function Ball({ translate }: BallProps) {
  return (
    <div
      style={{
        backgroundColor: "rgb(200,0,255)",
        height: "20px",
        width: "20px",
        borderRadius: "50%",
        transform: `translateY(${translate}px)`,
      }}
    ></div>
  );
}
