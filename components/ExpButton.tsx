"use client";

import Image from "next/image";
import Link from "next/link";

const ExpButton = () => {
  return (
    <button
      type="button"
      id="explore-btn"
      className="mt-7 mx-auto text-white bg-gray-400"
      onClick={() => console.log("Hello there")}
    >
      <Link href="#events">
        Explore Events
        <Image
          src="/icons/arrow-down.svg"
          alt="arrow-down"
          width={24}
          height={24}
        />
      </Link>
    </button>
  );
};

export default ExpButton;
