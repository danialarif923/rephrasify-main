import Link from "next/link";
import React from "react";

function ServiceCard({ icon: Icon, text, href }) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-lg p-4 rounded-lg  bg-background shadow-sm cursor-pointer"
    >
      <Icon className="h-20 w-8 text-primary mb-2" />
      <p className="text-sm font-medium text-gray-700">{text}</p>
    </Link>
  );
}

export default ServiceCard;
