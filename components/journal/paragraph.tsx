"use client"

interface ParagraphProps {
  children: string;
  className?: string;
}

export default function Paragraph({ children, className = "" }: ParagraphProps) {
  if (!children || children.length === 0) return null;

  const firstLetter = children.charAt(0);
  const restOfText = children.slice(1);

  return (
    <p className={`relative text-justify ${className}`}>
      <span className="float-left text-6xl leading-[0.8] mr-2 font-serif mt-1">
        {firstLetter}
      </span>
      {restOfText}
    </p>
  );
}
