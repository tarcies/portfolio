export function Gap({
  height,
  className,
}: {
  height?: string;
  className?: string;
}) {
  return (
    <div
      style={{ height: height && height }}
      className={className && className}
    ></div>
  );
}
