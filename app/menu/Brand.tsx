import type { Settings } from "@prisma/client";
import Link from "next/link";
import Image from "next/image";
import styles from "./menu.module.css";

// A compact mark for the sample restaurant until staff upload their own logo.
function Slice() {
  return (
    <svg
      className={styles.slice}
      viewBox="0 0 60 60"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 13C19 7 42 13 51 25L14 54a2 2 0 0 1-3.3-1.6Z" fill="#fff3cd" />
      <path d="M6 18C2 16 2 10 6 8C25 2 45 9 56 23C58 27 54 33 49 30C39 18 21 14 6 18Z" fill="#f8a43d" />
      <path d="M22 9l-2 3m14 0-2 3m13 3-2 2" />
      <g fill="#e44328" stroke="none">
        <circle cx="19" cy="26" r="5.4" />
        <circle cx="35" cy="29" r="4.6" />
        <circle cx="18.5" cy="40" r="3.6" />
      </g>
      <path d="M17 32l1 1m9-11 1 1m-4 12 1-1m-10 13 1-1" />
    </svg>
  );
}

export default function Brand({ settings }: { settings: Settings }) {
  return (
    <Link href="/menu" className={styles.brand}>
      {settings.logo ? <Image src={settings.logo} unoptimized alt="" width={56} height={56} /> : <Slice />}
      <span>
        {settings.name}
        {settings.name === "The Pizza Company" && <small>Myanmar</small>}
      </span>
    </Link>
  );
}
