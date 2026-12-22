import { requireUser, logout } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Notifications } from "./controls";
import { Navigation } from "./navigation";
import "./panel.css";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const settings = await prisma.settings.findUnique({ where: { id: 1 } });
  return (
    <div className="adm-panel">
      <Navigation
        name={user.name}
        admin={user.role === "ADMIN"}
        logoutAction={logout}
        restaurant={settings?.name ?? "The Pizza Company"}
        logo={settings?.logo}
      />
      <Notifications>
        <main className="adm-content">{children}</main>
      </Notifications>
    </div>
  );
}
