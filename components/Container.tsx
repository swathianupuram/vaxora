export default function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`w-full px-6 md:px-12 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}
