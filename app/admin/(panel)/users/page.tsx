import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { removeUser, saveUser } from "../actions";
import { Editor, Remove, Save } from "../controls";
import { Empty, Heading, RecordId, Toggle } from "../fields";

type Person = { id: number; name: string; email: string; role: string; active: boolean };

function UserEditor({ user, self = false }: { user?: Person; self?: boolean }) {
  return (
    <Editor title={user ? `Edit ${user.name}` : "Add user"} edit={!!user}>
      <Save action={saveUser} message="User saved" submit="Save user">
        <RecordId id={user?.id} />
        <label className="adm-field">
          Name
          <input name="name" defaultValue={user?.name} maxLength={120} required />
        </label>
        <label className="adm-field">
          Email
          <input
            name="email"
            type="email"
            defaultValue={user?.email}
            maxLength={254}
            autoComplete="off"
            required
          />
        </label>
        <label className="adm-field">
          {user ? "New password (optional)" : "Password"}
          <input
            name="password"
            type="password"
            minLength={12}
            maxLength={72}
            autoComplete="new-password"
            required={!user}
          />
          <small>Use at least 12 characters. Changing a password signs the user out.</small>
        </label>
        {self ? (
          <>
            <input type="hidden" name="role" value="ADMIN" />
            <input type="hidden" name="active" value="on" />
          </>
        ) : (
          <>
            <label className="adm-field">
              Role
              <select name="role" defaultValue={user?.role || "EDITOR"}>
                <option value="EDITOR">Editor</option>
                <option value="ADMIN">Administrator</option>
              </select>
            </label>
            <Toggle label="Active" value={user?.active} />
          </>
        )}
      </Save>
    </Editor>
  );
}

export default async function Users() {
  const actor = await requireUser("ADMIN");
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, active: true },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <Heading
        title="Users"
        description="Editors manage the menu. Administrators can also update settings and accounts."
      >
        <UserEditor />
      </Heading>
      <section className="adm-card">
        {!users.length && <Empty>No users yet.</Empty>}
        {users.map((user) => (
          <div key={user.id} className="adm-list-row">
            <div className="adm-grow">
              <strong>
                {user.name}
                {actor.id === user.id && " (you)"}
              </strong>
              <small>
                {user.email} · {user.role === "ADMIN" ? "Administrator" : "Editor"}
              </small>
            </div>
            <span className={user.active ? "adm-chip" : "adm-chip muted"}>
              {user.active ? "Active" : "Inactive"}
            </span>
            <div className="adm-actions">
              <UserEditor user={user} self={actor.id === user.id} />
              {actor.id !== user.id && <Remove id={user.id} name={user.name} action={removeUser} />}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
