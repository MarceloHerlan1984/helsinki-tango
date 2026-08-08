import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { toCSV, downloadCSV } from "@/lib/csv";

type EventRow = {
  id: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  location: string | null;
  image: string | null;
  price: number | null;
  early_bird_price: number | null;
  early_bird_deadline: string | null;
  capacity: number | null;
};

type RegStatus = "pending" | "confirmed" | "cancelled";

type Registration = {
  id: string;
  event_id: string;
  first_name: string;
  last_name: string;
  email: string;
  instagram: string;
  message: string | null;
  status: RegStatus;
  created_at: string;
};

type StudioRequest = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  dates: string | null;
  message: string | null;
  created_at: string;
};

type Subscriber = {
  id: string;
  email: string;
  created_at: string;
};

const inputCls =
  "w-full text-[1.5rem] leading-[2.2rem] h-[48px] px-3 bg-white dark:bg-background border border-[#d7d7db] dark:border-border rounded-lg focus:outline-none focus:border-[hsl(var(--primary))] transition-all placeholder:text-muted-foreground";

const emptyForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  location: "",
  image: "",
  price: "",
  early_bird_price: "",
  early_bird_deadline: "",
  capacity: "",
};

type Tab = "events" | "registrations" | "studio" | "subscribers";

const STATUS_STYLES: Record<RegStatus, string> = {
  pending: "bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-200",
  confirmed: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200",
  cancelled: "bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-200",
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("events");

  const [events, setEvents] = useState<EventRow[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [studio, setStudio] = useState<StudioRequest[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [uploading, setUploading] = useState(false);

  const [regSearch, setRegSearch] = useState("");

  const loadAll = useCallback(async () => {
    const [evs, regs, sr, subs] = await Promise.all([
      supabase.from("events").select("*").order("date", { ascending: true }),
      supabase.from("registrations").select("*").order("created_at", { ascending: false }),
      supabase.from("studio_requests").select("*").order("created_at", { ascending: false }),
      supabase.from("subscribers").select("*").order("created_at", { ascending: false }),
    ]);
    if (evs.data) setEvents(evs.data as EventRow[]);
    if (regs.data) setRegistrations(regs.data as Registration[]);
    if (sr.data) setStudio(sr.data as StudioRequest[]);
    if (subs.data) setSubscribers(subs.data as Subscriber[]);
  }, []);

  useEffect(() => {
    document.title = "Admin Dashboard — LI Space";
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        navigate("/admin/login", { replace: true });
        return;
      }
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id);
      const admin = !!roles?.some((r) => r.role === "admin");
      setIsAdmin(admin);
      if (admin) loadAll();
    })();
  }, [navigate, loadAll]);

  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingId(null);
  };

  const startEdit = (e: EventRow) => {
    setEditingId(e.id);
    setForm({
      title: e.title,
      description: e.description ?? "",
      date: e.date,
      time: e.time ?? "",
      location: e.location ?? "",
      image: e.image ?? "",
      price: e.price?.toString() ?? "",
      early_bird_price: e.early_bird_price?.toString() ?? "",
      early_bird_deadline: e.early_bird_deadline ?? "",
      capacity: e.capacity?.toString() ?? "",
    });
    setTab("events");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onUpload = async (file: File) => {
    setUploading(true);
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await supabase.storage.from("event-images").upload(path, file);
    if (error) {
      setUploading(false);
      toast({ title: "Upload failed", description: error.message, variant: "destructive" });
      return;
    }
    const { data } = supabase.storage.from("event-images").getPublicUrl(path);
    setForm((f) => ({ ...f, image: data.publicUrl }));
    setUploading(false);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.date) {
      toast({ title: "Title and date are required", variant: "destructive" });
      return;
    }
    const payload = {
      title: form.title,
      description: form.description || null,
      date: form.date,
      time: form.time || null,
      location: form.location || null,
      image: form.image || null,
      price: form.price ? Number(form.price) : null,
      early_bird_price: form.early_bird_price ? Number(form.early_bird_price) : null,
      early_bird_deadline: form.early_bird_deadline || null,
      capacity: form.capacity ? Number(form.capacity) : null,
    };
    const { error } = editingId
      ? await supabase.from("events").update(payload).eq("id", editingId)
      : await supabase.from("events").insert(payload);
    if (error) {
      toast({ title: "Save failed", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: editingId ? "Event updated" : "Event created" });
    resetForm();
    loadAll();
  };

  const onDeleteEvent = async (id: string) => {
    if (!confirm("Delete this event and all its registrations?")) return;
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    toast({ title: "Event deleted" });
    loadAll();
  };

  const onSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  // Registrations: search + group by event
  const filteredRegs = useMemo(() => {
    const q = regSearch.trim().toLowerCase();
    if (!q) return registrations;
    return registrations.filter(
      (r) =>
        r.first_name.toLowerCase().includes(q) ||
        r.last_name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.instagram.toLowerCase().includes(q),
    );
  }, [registrations, regSearch]);

  const eventById = useMemo(() => {
    const m = new Map<string, EventRow>();
    events.forEach((e) => m.set(e.id, e));
    return m;
  }, [events]);

  const updateRegStatus = async (id: string, status: RegStatus) => {
    const { error } = await supabase.from("registrations").update({ status }).eq("id", id);
    if (error) return toast({ title: "Update failed", description: error.message, variant: "destructive" });
    setRegistrations((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const deleteReg = async (id: string) => {
    if (!confirm("Delete this registration?")) return;
    const { error } = await supabase.from("registrations").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setRegistrations((rs) => rs.filter((r) => r.id !== id));
  };

  const deleteStudio = async (id: string) => {
    if (!confirm("Delete this studio request?")) return;
    const { error } = await supabase.from("studio_requests").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setStudio((s) => s.filter((r) => r.id !== id));
  };

  const deleteSubscriber = async (id: string) => {
    if (!confirm("Remove this subscriber?")) return;
    const { error } = await supabase.from("subscribers").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setSubscribers((s) => s.filter((r) => r.id !== id));
  };

  const exportRegs = () => {
    const rows = filteredRegs.map((r) => ({
      event: eventById.get(r.event_id)?.title ?? r.event_id,
      first_name: r.first_name,
      last_name: r.last_name,
      email: r.email,
      instagram: r.instagram,
      status: r.status,
      message: r.message ?? "",
      created_at: r.created_at,
    }));
    downloadCSV(
      `registrations-${format(new Date(), "yyyy-MM-dd")}.csv`,
      toCSV(rows, ["event", "first_name", "last_name", "email", "instagram", "status", "message", "created_at"]),
    );
  };

  const exportStudio = () => {
    downloadCSV(
      `studio-requests-${format(new Date(), "yyyy-MM-dd")}.csv`,
      toCSV(
        studio.map((s) => ({ ...s, phone: s.phone ?? "", dates: s.dates ?? "", message: s.message ?? "" })),
        ["name", "email", "phone", "dates", "message", "created_at"],
      ),
    );
  };

  const exportSubs = () => {
    downloadCSV(
      `subscribers-${format(new Date(), "yyyy-MM-dd")}.csv`,
      toCSV(subscribers, ["email", "created_at"]),
    );
  };

  if (isAdmin === null) {
    return (
      <div className="min-h-screen bg-background">
        <SEO title="Admin Dashboard" description="Administration dashboard for Tango Club Helsinki." path="/admin" noIndex />
        <Header />
        <Section className="pt-20"><p className="text-[1.6rem] text-muted-foreground w-full text-left">Loading…</p></Section>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <SEO title="Admin Dashboard" description="Administration dashboard for Tango Club Helsinki." path="/admin" noIndex />
        <Header />
        <Section className="pt-20">
          <div className="w-full text-left max-w-[60rem]">
            <h1 className="text-[3rem] font-semibold mb-4">Not authorized</h1>
            <p className="text-[1.6rem] text-muted-foreground mb-6">
              You're signed in but don't have admin permissions. Ask the workspace owner to grant your user the <code>admin</code> role in the backend (<code>user_roles</code> table).
            </p>
            <button onClick={onSignOut} className="text-[1.5rem] underline">Sign out</button>
          </div>
        </Section>
        <Footer />
      </div>
    );
  }

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "events", label: "Events", count: events.length },
    { id: "registrations", label: "Registrations", count: registrations.length },
    { id: "studio", label: "Studio requests", count: studio.length },
    { id: "subscribers", label: "Subscribers", count: subscribers.length },
  ];

  // Group filtered registrations by event for display
  const regsByEvent = new Map<string, Registration[]>();
  filteredRegs.forEach((r) => {
    const arr = regsByEvent.get(r.event_id) ?? [];
    arr.push(r);
    regsByEvent.set(r.event_id, arr);
  });

  return (
    <div className="min-h-screen bg-background">
      <SEO title="Admin Dashboard" description="Administration dashboard for Tango Club Helsinki." path="/admin" noIndex />
      <Header />

      <Section className="pt-20 md:pt-28">
        <div className="w-full flex items-center justify-between mb-10">
          <h1 className="text-[3.6rem] md:text-[4.6rem] font-semibold leading-[1.1]">Admin</h1>
          <button onClick={onSignOut} className="text-[1.5rem] underline text-muted-foreground hover:text-foreground">
            Sign out
          </button>
        </div>

        {/* Tabs */}
        <div className="w-full mb-10 flex flex-wrap gap-2 border-b border-border">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`text-[1.4rem] px-4 py-3 -mb-px border-b-2 transition-colors ${
                tab === t.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
              {typeof t.count === "number" && (
                <span className="ml-2 text-muted-foreground">({t.count})</span>
              )}
            </button>
          ))}
        </div>

        {/* EVENTS TAB */}
        {tab === "events" && (
          <>
            <div className="w-full mb-20">
              <h2 className="text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground mb-6 pb-4 border-b border-border text-left">
                {editingId ? "Edit event" : "New event"}
              </h2>
              <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <input className={inputCls} placeholder="Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                <input className={inputCls} placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                <input className={inputCls} type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
                <input className={inputCls} placeholder="Time (e.g. 19:00–21:00)" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                <input className={inputCls} type="number" step="0.01" placeholder="Price (€)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                <input className={inputCls} type="number" step="0.01" placeholder="Early bird price (€)" value={form.early_bird_price} onChange={(e) => setForm({ ...form, early_bird_price: e.target.value })} />
                <input className={inputCls} type="date" placeholder="Early bird deadline" value={form.early_bird_deadline} onChange={(e) => setForm({ ...form, early_bird_deadline: e.target.value })} />
                <input className={inputCls} type="number" placeholder="Capacity" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
                <textarea className={`${inputCls} h-auto py-3 md:col-span-2`} rows={5} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

                <div className="md:col-span-2 flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
                    className="text-[1.4rem]"
                  />
                  {uploading && <span className="text-[1.4rem] text-muted-foreground">Uploading…</span>}
                  {form.image && <img src={form.image} alt="" className="h-16 w-16 object-cover rounded-lg" />}
                </div>

                <div className="md:col-span-2 flex gap-3">
                  <button type="submit" className="text-[1.5rem] font-medium h-[48px] px-8 bg-foreground text-background rounded-lg hover:opacity-90 transition-all">
                    {editingId ? "Update event" : "Create event"}
                  </button>
                  {editingId && (
                    <button type="button" onClick={resetForm} className="text-[1.5rem] h-[48px] px-6 border border-border rounded-lg">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="w-full">
              <h2 className="text-[1.4rem] uppercase tracking-[0.2rem] text-muted-foreground mb-6 pb-4 border-b border-border text-left">
                All events ({events.length})
              </h2>
              <ul className="divide-y divide-border w-full text-left">
                {events.map((e) => {
                  const regs = registrations.filter((r) => r.event_id === e.id);
                  return (
                    <li key={e.id} className="py-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start">
                      <div>
                        <p className="text-[1.3rem] uppercase tracking-[0.15rem] text-muted-foreground mb-1">
                          {format(new Date(e.date), "EEE, MMM d, yyyy")}{e.time ? ` · ${e.time}` : ""}
                        </p>
                        <h3 className="text-[2rem] font-semibold">{e.title}</h3>
                        <p className="text-[1.4rem] text-muted-foreground mt-1">
                          {regs.length}{e.capacity ? ` / ${e.capacity}` : ""} registered
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => startEdit(e)} className="text-[1.4rem] px-4 h-[40px] border border-border rounded-lg">Edit</button>
                        <button onClick={() => onDeleteEvent(e.id)} className="text-[1.4rem] px-4 h-[40px] border border-destructive text-destructive rounded-lg">Delete</button>
                      </div>
                    </li>
                  );
                })}
                {events.length === 0 && <li className="py-6 text-[1.5rem] text-muted-foreground">No events yet.</li>}
              </ul>
            </div>
          </>
        )}

        {/* REGISTRATIONS TAB */}
        {tab === "registrations" && (
          <div className="w-full text-left">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <input
                className={`${inputCls} max-w-[36rem]`}
                placeholder="Search name, email, instagram…"
                value={regSearch}
                onChange={(e) => setRegSearch(e.target.value)}
              />
              <button onClick={exportRegs} className="text-[1.4rem] h-[48px] px-5 border border-border rounded-lg hover:bg-muted transition-colors">
                Export CSV
              </button>
              <span className="text-[1.4rem] text-muted-foreground ml-auto">
                {filteredRegs.length} of {registrations.length}
              </span>
            </div>

            {events.map((e) => {
              const regs = regsByEvent.get(e.id);
              if (!regs || regs.length === 0) return null;
              return (
                <div key={e.id} className="mb-10">
                  <div className="flex items-baseline justify-between mb-3 pb-2 border-b border-border">
                    <h3 className="text-[1.8rem] font-semibold">{e.title}</h3>
                    <span className="text-[1.3rem] uppercase tracking-[0.15rem] text-muted-foreground">
                      {regs.length}{e.capacity ? ` / ${e.capacity}` : ""} registered
                    </span>
                  </div>
                  <ul className="divide-y divide-border">
                    {regs.map((r) => (
                      <li key={r.id} className="py-4 grid grid-cols-1 md:grid-cols-[1.5fr_2fr_1fr_auto_auto] gap-3 items-center text-[1.4rem]">
                        <div>
                          <p className="font-medium">{r.first_name} {r.last_name}</p>
                          <p className="text-muted-foreground text-[1.2rem]">{r.instagram}</p>
                        </div>
                        <div>
                          <p>{r.email}</p>
                          {r.message && <p className="text-muted-foreground text-[1.2rem] mt-1 line-clamp-2">{r.message}</p>}
                        </div>
                        <p className="text-muted-foreground text-[1.2rem]">{format(new Date(r.created_at), "MMM d, HH:mm")}</p>
                        <select
                          value={r.status}
                          onChange={(ev) => updateRegStatus(r.id, ev.target.value as RegStatus)}
                          className={`text-[1.2rem] uppercase tracking-[0.1rem] px-3 py-2 rounded-full border-0 font-medium ${STATUS_STYLES[r.status]}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button onClick={() => deleteReg(r.id)} className="text-[1.3rem] px-3 h-[36px] border border-destructive text-destructive rounded-lg">
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* Registrations with no matching event (orphans) */}
            {(() => {
              const orphans = filteredRegs.filter((r) => !eventById.has(r.event_id));
              if (orphans.length === 0) return null;
              return (
                <div className="mb-10">
                  <h3 className="text-[1.8rem] font-semibold mb-3 pb-2 border-b border-border">Unassigned</h3>
                  <ul className="divide-y divide-border">
                    {orphans.map((r) => (
                      <li key={r.id} className="py-3 text-[1.4rem] flex items-center justify-between gap-3">
                        <span>{r.first_name} {r.last_name} — {r.email}</span>
                        <button onClick={() => deleteReg(r.id)} className="text-[1.3rem] px-3 h-[36px] border border-destructive text-destructive rounded-lg">
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })()}

            {filteredRegs.length === 0 && (
              <p className="text-[1.5rem] text-muted-foreground py-6">No registrations match.</p>
            )}
          </div>
        )}

        {/* STUDIO REQUESTS TAB */}
        {tab === "studio" && (
          <div className="w-full text-left">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={exportStudio} className="text-[1.4rem] h-[48px] px-5 border border-border rounded-lg hover:bg-muted transition-colors">
                Export CSV
              </button>
              <span className="text-[1.4rem] text-muted-foreground ml-auto">{studio.length} total</span>
            </div>
            <ul className="divide-y divide-border">
              {studio.map((s) => (
                <li key={s.id} className="py-5 grid grid-cols-1 md:grid-cols-[1fr_1.2fr_1fr_auto] gap-3 items-start text-[1.4rem]">
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-muted-foreground text-[1.2rem]">{format(new Date(s.created_at), "MMM d, yyyy · HH:mm")}</p>
                  </div>
                  <div>
                    <p>{s.email}</p>
                    {s.phone && <p className="text-muted-foreground text-[1.2rem]">{s.phone}</p>}
                  </div>
                  <div>
                    {s.dates && <p className="text-[1.3rem]"><span className="text-muted-foreground">Dates:</span> {s.dates}</p>}
                    {s.message && <p className="text-muted-foreground text-[1.2rem] mt-1 whitespace-pre-line">{s.message}</p>}
                  </div>
                  <button onClick={() => deleteStudio(s.id)} className="text-[1.3rem] px-3 h-[36px] border border-destructive text-destructive rounded-lg">
                    Delete
                  </button>
                </li>
              ))}
              {studio.length === 0 && <li className="py-6 text-[1.5rem] text-muted-foreground">No studio requests yet.</li>}
            </ul>
          </div>
        )}

        {/* SUBSCRIBERS TAB */}
        {tab === "subscribers" && (
          <div className="w-full text-left">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={exportSubs} className="text-[1.4rem] h-[48px] px-5 border border-border rounded-lg hover:bg-muted transition-colors">
                Export CSV
              </button>
              <span className="text-[1.4rem] text-muted-foreground ml-auto">{subscribers.length} total</span>
            </div>
            <ul className="divide-y divide-border">
              {subscribers.map((s) => (
                <li key={s.id} className="py-4 grid grid-cols-[1fr_auto_auto] gap-3 items-center text-[1.4rem]">
                  <span>{s.email}</span>
                  <span className="text-muted-foreground text-[1.2rem]">{format(new Date(s.created_at), "MMM d, yyyy")}</span>
                  <button onClick={() => deleteSubscriber(s.id)} className="text-[1.3rem] px-3 h-[36px] border border-destructive text-destructive rounded-lg">
                    Delete
                  </button>
                </li>
              ))}
              {subscribers.length === 0 && <li className="py-6 text-[1.5rem] text-muted-foreground">No subscribers yet.</li>}
            </ul>
          </div>
        )}
      </Section>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
