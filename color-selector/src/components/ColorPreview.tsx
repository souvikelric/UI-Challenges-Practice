type Props = {
  currentColor: string;
};
export default function ColorPreview({ currentColor }: Props) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <div
        style={{ backgroundColor: currentColor }}
        className="color-preview"
      ></div>
      <span
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          backgroundColor: "#010001",
          border: "1px solid gray",
          borderRadius: "18px",
          color: "white",
        }}
      >
        {currentColor}
      </span>
    </div>
  );
}
