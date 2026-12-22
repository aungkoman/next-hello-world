"use client";

import {
  LayoutDashboard,
  Tags,
  Utensils,
  BadgePercent,
  Images,
  QrCode,
  UsersRound,
  Settings2,
  ArrowUpRight,
  Pizza,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menu = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/admin" },
  { title: "Menu items", icon: Utensils, url: "/admin/products" },
  { title: "Categories", icon: Tags, url: "/admin/categories" },
  { title: "Promotions", icon: BadgePercent, url: "/admin/promotions" },
  { title: "Banners", icon: Images, url: "/admin/banners" },
  { title: "QR codes", icon: QrCode, url: "/admin/qr-codes" },
  { title: "Settings", icon: Settings2, url: "/admin/settings", restricted: true },
  { title: "Users", icon: UsersRound, url: "/admin/users", restricted: true },
];

type Props = {
  name: string;
  admin: boolean;
  restaurant: string;
  logo?: string | null;
  logoutAction: () => Promise<void>;
};

export function Navigation({ name, admin, restaurant, logo, logoutAction }: Props) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  return (
    <aside
      className="adm-sidebar"
      onKeyDown={(event) => {
        if (event.key === "Escape") setExpanded(false);
      }}
    >
      <div className="adm-row">
        <Link href="/admin" className="adm-brand" onClick={() => setExpanded(false)}>
          {logo ? (
            <Image src={logo} alt="" width={42} height={42} unoptimized />
          ) : (
            <span>
              <Pizza size={24} />
            </span>
          )}
          <div>
            {restaurant}
            <small>Menu manager</small>
          </div>
        </Link>
        <button
          type="button"
          className="adm-icon adm-toggle"
          aria-label="Toggle navigation"
          aria-expanded={expanded}
          aria-controls="adm-navigation"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
      </div>
      <div id="adm-navigation" data-expanded={expanded}>
        <nav aria-label="Admin panel">
          {menu
            .filter((item) => !item.restricted || admin)
            .map(({ title, url, icon: Icon }) => (
              <Link
                key={url}
                href={url}
                onClick={() => setExpanded(false)}
                aria-current={
                  pathname === url || (url !== "/admin" && pathname.startsWith(url + "/"))
                    ? "page"
                    : undefined
                }
              >
                <Icon size={19} />
                {title}
              </Link>
            ))}
        </nav>
        <Link className="adm-external" href="/menu" target="_blank" rel="noopener">
          View public menu <ArrowUpRight size={18} />
        </Link>
        <div className="adm-account adm-row">
          <div>
            <strong>{name}</strong>
            <small>{admin ? "Administrator" : "Editor"}</small>
          </div>
          <form action={logoutAction}>
            <button className="adm-icon" type="submit" title="Sign out" aria-label="Sign out">
              <LogOut size={18} />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
