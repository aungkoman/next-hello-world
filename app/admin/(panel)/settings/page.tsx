import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveSettings } from "../actions";
import { Photo, Save } from "../controls";
import { Heading, Toggle } from "../fields";

export default async function Settings() {
  await requireUser("ADMIN");
  const settings = await prisma.settings.findUnique({ where: { id: 1 } });
  return (
    <>
      <Heading title="Settings" description="Set the restaurant name and logo on the public menu." />
      <section className="adm-card adm-narrow">
        <Save action={saveSettings} message="Settings saved">
          <label className="adm-field">
            Restaurant name
            <input
              name="name"
              defaultValue={settings?.name ?? "The Pizza Company"}
              maxLength={120}
              required
            />
          </label>
          <Photo label="Logo" src={settings?.logo} />
          {settings?.logo && <Toggle name="clearImage" label="Remove logo" value={false} />}
        </Save>
      </section>
    </>
  );
}
