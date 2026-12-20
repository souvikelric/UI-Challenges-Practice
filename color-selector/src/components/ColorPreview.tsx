type Props = {
  currentColor: string;
};
export default function ColorPreview({ currentColor }: Props) {
  return (
    <div
      style={{ backgroundColor: currentColor }}
      className="color-preview"
    ></div>
  );
}
