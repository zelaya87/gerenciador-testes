import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";

interface ToolCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

export function ToolCard({ title, description, icon, href }: ToolCardProps) {
  return (
    <Link href={href} className="block transition-transform hover:scale-105">
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center gap-4">
          <div className="p-2 bg-gray-100 rounded-lg dark:bg-gray-800">
            <Image
              src={icon}
              alt={`${title} icon`}
              width={32}
              height={32}
              className="w-8 h-8"
            />
          </div>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{description}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
