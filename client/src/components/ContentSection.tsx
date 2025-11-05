import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

interface ContentSectionProps {
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export default function ContentSection({ children, className = "", noPadding = false }: ContentSectionProps) {
  return (
    <Card className={`${noPadding ? '' : 'p-6 md:p-8'} shadow-sm ${className}`}>
      {children}
    </Card>
  );
}
