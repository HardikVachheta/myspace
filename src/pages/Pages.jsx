import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    Users,
    Gift,
    CalendarDays,
    GraduationCap,
    ArrowUpRight,
    Plus,
    Search,
    Upload,
    MoreHorizontal,
    Clock3,
    Sparkles,
    BookOpen,
    MapPin,
    Mail,
    Phone,
    Trash2,
    Edit3,
    CloudSun,
    CalendarCheck,
    Cake,
    Camera,
    MapPinned,
    X,
    Heart,
    UsersRound,
    ChevronDown,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import PanchangCalendar from "./PanchangCalendar";
import "../panchang.css";
import "../friends-birthdays.css";
const fade = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35 },
};
function Heading({ eyebrow, title, description, action }) {
    return (
        <div className="page-heading">
            <div>
                <div className="eyebrow">{eyebrow}</div>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            {action}
        </div>
    );
}
function Stat({ icon: Icon, label, value, sub, color }) {
    return (
        <motion.div {...fade} className="stat-card">
            <div className={`stat-icon ${color}`}>
                <Icon size={20} />
            </div>
            <div className="stat-copy">
                <span>{label}</span>
                <strong>{value}</strong>
                <small>{sub}</small>
            </div>
            <ArrowUpRight className="stat-arrow" size={17} />
        </motion.div>
    );
}
export function Dashboard() {
    const { user } = useAuth();
    const [friends, setFriends] = useState([]);
    useEffect(() => {
        api.get("/friends")
            .then((r) => setFriends(r.data.friends))
            .catch(() => {});
    }, []);
    const upcoming = useMemo(
        () =>
            friends
                .filter((f) => f.birthDate)
                .map((f) => {
                    const d = new Date(f.birthDate);
                    const now = new Date();
                    let next = new Date(
                        now.getFullYear(),
                        d.getMonth(),
                        d.getDate(),
                    );
                    if (
                        next <
                        new Date(
                            now.getFullYear(),
                            now.getMonth(),
                            now.getDate(),
                        )
                    )
                        next.setFullYear(now.getFullYear() + 1);
                    return {
                        ...f,
                        days: Math.ceil(
                            (next -
                                new Date(
                                    now.getFullYear(),
                                    now.getMonth(),
                                    now.getDate(),
                                )) /
                                86400000,
                        ),
                    };
                })
                .sort((a, b) => a.days - b.days)
                .slice(0, 4),
        [friends],
    );
    return (
        <>
            <div className="welcome-banner">
                <div>
                    <div className="eyebrow">YOUR PERSONAL OVERVIEW</div>
                    <h1>
                        Good to see you, {user?.name?.split(" ")[0] || "there"}{" "}
                        <span>✦</span>
                    </h1>
                    <p>
                        Keep your people, plans and progress in one thoughtful
                        space.
                    </p>
                    <div className="welcome-date">
                        <CalendarCheck size={15} />{" "}
                        {new Date().toLocaleDateString("en-IN", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })}
                    </div>
                </div>
                <div className="welcome-art">
                    <div className="sun-orbit">
                        <CloudSun size={64} />
                    </div>
                    <span className="spark s1">✦</span>
                    <span className="spark s2">✧</span>
                </div>
            </div>
            <div className="section-title">
                <div>
                    <h2>Your overview</h2>
                    <p>A quick look at your personal workspace.</p>
                </div>
            </div>
            <div className="stats-grid">
                <Stat
                    icon={Users}
                    label="Friends saved"
                    value={friends.length}
                    sub="People in your circle"
                    color="blue"
                />
                <Stat
                    icon={Gift}
                    label="Upcoming birthdays"
                    value={upcoming.length}
                    sub="Next birthday reminders"
                    color="peach"
                />
                <Stat
                    icon={CalendarDays}
                    label="Calendar"
                    value="2027"
                    sub="Gujarati Panchang"
                    color="purple"
                />
                <Stat
                    icon={GraduationCap}
                    label="Exam workspace"
                    value="Ready"
                    sub="Your learning corner"
                    color="green"
                />
            </div>
            <div className="dashboard-grid">
                <section className="panel upcoming-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Upcoming birthdays</h3>
                            <p>Celebrate the people who matter.</p>
                        </div>
                        <a href="/birthdays">
                            View all <ArrowUpRight size={15} />
                        </a>
                    </div>
                    {upcoming.length ? (
                        upcoming.map((f, i) => (
                            <div className="birthday-row" key={f._id}>
                                <div
                                    className="person-avatar"
                                    style={{
                                        background: [
                                            "#e9efff",
                                            "#fff0e6",
                                            "#e8f5ed",
                                            "#f2eafd",
                                        ][i % 4],
                                    }}
                                >
                                    {f.name[0]}
                                </div>
                                <div className="person-info">
                                    <b>{f.name}</b>
                                    <small>
                                        {new Date(
                                            f.birthDate,
                                        ).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "long",
                                        })}
                                    </small>
                                </div>
                                <span className="count-pill">
                                    {f.days === 0 ? "Today" : `${f.days} days`}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="empty-inline">
                            <Gift size={25} />
                            <span>
                                Add friends with birthdays to see reminders
                                here.
                            </span>
                        </div>
                    )}
                </section>
                <section className="panel quick-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Quick access</h3>
                            <p>Jump back into your workspace.</p>
                        </div>
                        <Sparkles size={18} className="muted-icon" />
                    </div>
                    <div className="quick-grid">
                        <a href="/friends">
                            <span className="quick-icon blue">
                                <Users />
                            </span>
                            <b>Friends</b>
                            <small>Manage contacts</small>
                        </a>
                        <a href="/birthdays">
                            <span className="quick-icon peach">
                                <Gift />
                            </span>
                            <b>Birthdays</b>
                            <small>Never miss a day</small>
                        </a>
                        <a href="/calendar">
                            <span className="quick-icon purple">
                                <CalendarDays />
                            </span>
                            <b>Calendar</b>
                            <small>Gujarati Panchang</small>
                        </a>
                        <a href="/exams">
                            <span className="quick-icon green">
                                <BookOpen />
                            </span>
                            <b>Study room</b>
                            <small>RRB preparation</small>
                        </a>
                    </div>
                </section>
            </div>
        </>
    );
}
const blank = {
    name: "", email: "", phone: "", birthDate: "", gender: "",
    address: "", city: "", photo: "", avatar: "person-01",
    latitude: null, longitude: null,
};

// Human-style illustrated avatars. The seed is persisted in MongoDB as `avatar`.
const avatarChoices = [
    { id: "person-01", label: "Aarav", gender: "Man" },
    { id: "person-02", label: "Rohan", gender: "Man" },
    { id: "person-03", label: "Kabir", gender: "Man" },
    { id: "person-04", label: "Vivaan", gender: "Man" },
    { id: "person-05", label: "Anaya", gender: "Woman" },
    { id: "person-06", label: "Diya", gender: "Woman" },
    { id: "person-07", label: "Meera", gender: "Woman" },
    { id: "person-08", label: "Ira", gender: "Woman" },
    { id: "person-09", label: "Dev", gender: "Man" },
    { id: "person-10", label: "Arjun", gender: "Man" },
    { id: "person-11", label: "Kiara", gender: "Woman" },
    { id: "person-12", label: "Aadhya", gender: "Woman" },
];
function avatarUrl(id) {
    return `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(id || "person-01")}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
}
function Avatar({ person, size = "normal" }) {
    const [failed, setFailed] = useState(false);
    const choice = avatarChoices.find((a) => a.id === person?.avatar) || avatarChoices[0];
    return (
        <div className={`ms-avatar ${size === "large" ? "ms-avatar-large" : ""}`}>
            {person?.photo ? (
                <img src={person.photo} alt={person.name || "Friend"} loading="lazy" />
            ) : !failed ? (
                <img src={avatarUrl(choice.id)} alt={`${choice.label} avatar`} loading="lazy" onError={() => setFailed(true)} />
            ) : (
                <span>{(person?.name || "F").slice(0, 1).toUpperCase()}</span>
            )}
        </div>
    );
}
function daysUntilBirthday(date) {
    const d = new Date(date);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = new Date(now.getFullYear(), d.getMonth(), d.getDate());
    if (next < today) next.setFullYear(next.getFullYear() + 1);
    return { days: Math.round((next - today) / 86400000), next, age: next.getFullYear() - d.getFullYear() };
}

// Leaflet is loaded on demand so no extra npm package is required.
function MapPicker({ latitude, longitude, onPick }) {
    const mapEl = useRef(null);
    const mapRef = useRef(null);
    const markerRef = useRef(null);
    const [mapReady, setMapReady] = useState(false);
    const [mapError, setMapError] = useState("");
    useEffect(() => {
        let cancelled = false;
        const loadCss = () => {
            if (document.querySelector("#myspace-leaflet-css")) return;
            const link = document.createElement("link");
            link.id = "myspace-leaflet-css";
            link.rel = "stylesheet";
            link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
            document.head.appendChild(link);
        };
        const loadScript = () => new Promise((resolve, reject) => {
            if (window.L) return resolve(window.L);
            const existing = document.querySelector("#myspace-leaflet-js");
            if (existing) { existing.addEventListener("load", () => resolve(window.L), { once: true }); existing.addEventListener("error", reject, { once: true }); return; }
            const script = document.createElement("script");
            script.id = "myspace-leaflet-js";
            script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
            script.onload = () => resolve(window.L);
            script.onerror = reject;
            document.body.appendChild(script);
        });
        loadCss();
        loadScript().then((L) => {
            if (cancelled || !mapEl.current || mapRef.current) return;
            const initial = latitude != null && longitude != null ? [Number(latitude), Number(longitude)] : [23.0225, 72.5714];
            const map = L.map(mapEl.current).setView(initial, latitude != null ? 15 : 11);
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(map);
            mapRef.current = map;
            if (latitude != null && longitude != null) markerRef.current = L.marker(initial).addTo(map);
            map.on("click", (event) => {
                const point = { latitude: Number(event.latlng.lat.toFixed(6)), longitude: Number(event.latlng.lng.toFixed(6)) };
                if (markerRef.current) markerRef.current.setLatLng(event.latlng);
                else markerRef.current = L.marker(event.latlng).addTo(map);
                onPick(point);
            });
            setMapReady(true);
            setTimeout(() => map.invalidateSize(), 100);
        }).catch(() => setMapError("Map could not load. Check your internet connection and try again."));
        return () => { cancelled = true; if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; markerRef.current = null; } };
    }, []);
    useEffect(() => {
        const map = mapRef.current;
        if (!map || latitude == null || longitude == null) return;
        const point = [Number(latitude), Number(longitude)];
        map.setView(point, 15);
        if (markerRef.current) markerRef.current.setLatLng(point);
        else markerRef.current = window.L.marker(point).addTo(map);
    }, [latitude, longitude]);
    return <div className="ms-map-wrap">
        <div className="ms-map-top"><span><MapPinned size={16}/> Select exact location</span><small>{mapReady ? "Click anywhere on the map to drop a pin" : "Loading map…"}</small></div>
        <div className="ms-map" ref={mapEl}>{mapError && <div className="ms-map-error">{mapError}</div>}</div>
        <div className="ms-coordinates">{latitude != null && longitude != null ? `Selected: ${latitude}, ${longitude}` : "No pin selected · Default map: Ahmedabad"}</div>
    </div>;
}

export function Friends() {
    const [friends, setFriends] = useState([]);
    const [query, setQuery] = useState("");
    const [show, setShow] = useState(false);
    const [form, setForm] = useState(blank);
    const [editing, setEditing] = useState(null);
    const [busy, setBusy] = useState(false);
    const [photoFile, setPhotoFile] = useState(null);
    const [photoPreview, setPhotoPreview] = useState("");
    const [avatarTab, setAvatarTab] = useState("all");
    async function load() {
        try { setFriends((await api.get("/friends")).data.friends || []); }
        catch { toast.error("Could not load friends"); }
    }
    useEffect(() => { load(); }, []);
    const filtered = friends.filter((f) => [f.name, f.email, f.phone, f.city, f.address].join(" ").toLowerCase().includes(query.toLowerCase()));
    const withBirthdays = friends.filter((f) => f.birthDate).length;
    function open(f = null) {
        setEditing(f ? f._id : null);
        setForm(f ? { ...blank, ...f, birthDate: f.birthDate ? new Date(f.birthDate).toISOString().slice(0, 10) : "" } : { ...blank });
        setPhotoFile(null); setPhotoPreview(f?.photo || ""); setAvatarTab("all"); setShow(true);
    }
    function choosePhoto(e) {
        const file = e.target.files?.[0]; if (!file) return;
        if (!file.type.startsWith("image/")) return toast.error("Please choose an image file");
        if (file.size > 5 * 1024 * 1024) return toast.error("Image must be 5 MB or smaller");
        setPhotoFile(file); setPhotoPreview(URL.createObjectURL(file));
    }
    async function save(e) {
        e.preventDefault(); setBusy(true);
        try {
            const payload = { ...form, latitude: form.latitude == null ? null : Number(form.latitude), longitude: form.longitude == null ? null : Number(form.longitude) };
            let friendId = editing;
            if (editing) await api.patch(`/friends/${editing}`, payload);
            else { const { data } = await api.post("/friends", payload); friendId = data.friend._id; }
            if (photoFile) { const fd = new FormData(); fd.append("photo", photoFile); fd.append("friendId", friendId); await api.post("/friends/photo", fd); }
            toast.success(editing ? "Friend updated" : "Friend added"); setShow(false); await load();
        } catch (err) { toast.error(err.response?.data?.message || "Save failed"); }
        finally { setBusy(false); }
    }
    async function importFile(e) {
        const file = e.target.files?.[0]; if (!file) return;
        const fd = new FormData(); fd.append("file", file);
        try { const { data } = await api.post("/friends/import", fd); toast.success(data.message); load(); }
        catch (err) { toast.error(err.response?.data?.message || "Import failed"); }
        e.target.value = "";
    }
    async function remove(id) {
        if (!window.confirm("Delete this friend?")) return;
        try { await api.delete(`/friends/${id}`); toast.success("Friend deleted"); load(); }
        catch { toast.error("Delete failed"); }
    }
    const visibleAvatars = avatarChoices.filter((a) => avatarTab === "all" || a.gender === avatarTab);
    return <div className="ms-page">
        <div className="ms-page-heading">
            <div><span className="ms-eyebrow">YOUR PEOPLE, ALL IN ONE PLACE</span><h1><UsersRound/> My Friends</h1><p>Keep the details of your favourite people close.</p></div>
            <div className="ms-heading-actions">
                <label className="ms-btn ms-btn-soft"><Upload size={16}/> Import Excel<input type="file" accept=".xlsx,.xls" onChange={importFile} hidden/></label>
                <button className="ms-btn ms-btn-primary" onClick={() => open()}><Plus size={17}/> Add Friend</button>
            </div>
        </div>
        <div className="ms-friend-stats">
            <div><span className="ms-stat-icon violet"><UsersRound/></span><small>Total friends</small><strong>{friends.length}</strong><em>Your circle</em></div>
            <div><span className="ms-stat-icon peach"><Cake/></span><small>Have birthdays</small><strong>{withBirthdays}</strong><em>Birthday reminders</em></div>
            <div><span className="ms-stat-icon mint"><MapPin/></span><small>Cities</small><strong>{new Set(friends.map(f => f.city).filter(Boolean)).size}</strong><em>Places connected</em></div>
            <div><span className="ms-stat-icon pink"><Heart/></span><small>Saved contacts</small><strong>{filtered.length}</strong><em>Matching contacts</em></div>
        </div>
        <div className="ms-friends-toolbar"><div className="ms-search"><Search size={18}/><input placeholder="Search name, email, phone or city…" value={query} onChange={e => setQuery(e.target.value)}/></div><span>{filtered.length} contacts</span></div>
        {filtered.length ? <div className="ms-friends-grid">{filtered.map((f, i) => {
            const birthday = f.birthDate ? daysUntilBirthday(f.birthDate) : null;
            return <motion.article layout {...fade} className="ms-friend-card" key={f._id}>
                <div className={`ms-card-glow glow-${i % 4}`}/><button className="ms-card-edit" onClick={() => open(f)} aria-label={`Edit ${f.name}`}><Edit3 size={16}/></button>
                <div className="ms-friend-main"><Avatar person={f}/><div><h3>{f.name}</h3><p><MapPin size={13}/>{f.city || "Location not added"}</p></div></div>
                {birthday && <div className="ms-friend-bday"><Gift size={14}/><span>{new Date(f.birthDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span><b>{birthday.days === 0 ? "Today" : `${birthday.days} days`}</b></div>}
                <div className="ms-friend-contact">{f.email && <span><Mail size={14}/>{f.email}</span>}{f.phone && <span><Phone size={14}/>{f.phone}</span>}</div>
                <div className="ms-friend-foot"><span>{f.gender || "Friend"}</span><button onClick={() => remove(f._id)}><Trash2 size={14}/> Remove</button></div>
            </motion.article>;
        })}</div> : <div className="ms-empty"><UsersRound size={32}/><h3>{query ? "No matching friends" : "Your circle starts here"}</h3><p>{query ? "Try another search." : "Add a friend or import your Excel contact list."}</p>{!query && <button className="ms-btn ms-btn-primary" onClick={() => open()}><Plus size={16}/> Add your first friend</button>}</div>}
        {show && <div className="ms-modal-backdrop" onClick={() => setShow(false)}><div className="ms-friend-modal" onClick={e => e.stopPropagation()}>
            <div className="ms-modal-heading"><div><span className="ms-eyebrow">PERSONAL CONTACT</span><h2>{editing ? "Edit friend" : "Add a friend"}</h2><p>Add a photo or choose an illustrated person avatar.</p></div><button onClick={() => setShow(false)} aria-label="Close"><X/></button></div>
            <form onSubmit={save}>
                <div className="ms-avatar-area"><Avatar person={{ ...form, photo: photoPreview }}/><div className="ms-avatar-actions"><label className="ms-btn ms-btn-soft"><Camera size={15}/> Upload photo<input type="file" accept="image/*" onChange={choosePhoto} hidden/></label>{photoPreview && <button type="button" className="ms-text-btn" onClick={() => { setPhotoFile(null); setPhotoPreview(""); setForm(v => ({ ...v, photo: "" })); }}>Remove photo</button>}<small>Or select an avatar below · JPG/PNG/WebP · max 5 MB</small></div></div>
                <div className="ms-avatar-picker-head"><b>Choose an avatar</b><div><button type="button" className={avatarTab === "all" ? "active" : ""} onClick={() => setAvatarTab("all")}>All</button><button type="button" className={avatarTab === "Man" ? "active" : ""} onClick={() => setAvatarTab("Man")}>Men</button><button type="button" className={avatarTab === "Woman" ? "active" : ""} onClick={() => setAvatarTab("Woman")}>Women</button></div></div>
                <div className="ms-avatar-grid">{visibleAvatars.map(a => <button type="button" key={a.id} title={a.label} className={form.avatar === a.id && !photoPreview ? "selected" : ""} onClick={() => { setForm(v => ({ ...v, avatar: a.id, photo: "" })); setPhotoFile(null); setPhotoPreview(""); }}><img src={avatarUrl(a.id)} alt={a.label}/><span>{a.label}</span></button>)}</div>
                <div className="ms-form-grid">
                    <label><span>Full name *</span><input required value={form.name} onChange={e => setForm(v => ({ ...v, name: e.target.value }))} placeholder="Friend's full name"/></label>
                    <label><span>Email address</span><input type="email" value={form.email} onChange={e => setForm(v => ({ ...v, email: e.target.value }))} placeholder="name@example.com"/></label>
                    <label><span>Mobile number</span><input type="tel" value={form.phone} onChange={e => setForm(v => ({ ...v, phone: e.target.value }))} placeholder="Mobile number"/></label>
                    <label><span>Date of birth</span><input type="date" value={form.birthDate} onChange={e => setForm(v => ({ ...v, birthDate: e.target.value }))}/></label>
                    <label><span>Gender</span><select value={form.gender} onChange={e => setForm(v => ({ ...v, gender: e.target.value }))}><option value="">Select gender</option><option>Male</option><option>Female</option><option>Other</option></select></label>
                    <label><span>City</span><input value={form.city} onChange={e => setForm(v => ({ ...v, city: e.target.value }))} placeholder="e.g. Ahmedabad"/></label>
                    <label className="ms-form-full"><span>Address</span><textarea rows="2" value={form.address} onChange={e => setForm(v => ({ ...v, address: e.target.value }))} placeholder="House, street, area…"/></label>
                </div>
                <MapPicker latitude={form.latitude} longitude={form.longitude} onPick={({ latitude, longitude }) => setForm(v => ({ ...v, latitude, longitude }))}/>
                <div className="ms-modal-actions"><button type="button" className="ms-btn ms-btn-soft" onClick={() => setShow(false)}>Cancel</button><button className="ms-btn ms-btn-primary" disabled={busy}>{busy ? "Saving…" : editing ? "Save changes" : "Save friend"}</button></div>
            </form>
        </div></div>}
    </div>;
}

export function Birthdays() {
    const [friends, setFriends] = useState([]);
    const [view, setView] = useState("all");
    const [month, setMonth] = useState(new Date().getMonth());
    const [year, setYear] = useState(new Date().getFullYear());
    useEffect(() => { api.get("/friends").then(r => setFriends((r.data.friends || []).filter(f => f.birthDate))).catch(() => toast.error("Could not load birthdays")); }, []);
    const list = friends.map(f => ({ ...f, ...daysUntilBirthday(f.birthDate) })).sort((a, b) => a.days - b.days);
    const today = list.filter(f => f.days === 0);
    const next = list[0];
    const thisMonth = list.filter(f => f.next.getMonth() === new Date().getMonth());
    const visible = view === "30" ? list.filter(f => f.days <= 30) : view === "90" ? list.filter(f => f.days <= 90) : list;
    const monthStart = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthName = new Date(year, month, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    function shiftMonth(amount) { const d = new Date(year, month + amount, 1); setMonth(d.getMonth()); setYear(d.getFullYear()); }
    const birthdaysOn = (day) => friends.filter(f => { const d = new Date(f.birthDate); return d.getDate() === day && d.getMonth() === month; });
    return <div className="ms-page ms-birthday-page">
        <div className="ms-page-heading"><div><span className="ms-eyebrow">LITTLE MOMENTS, BIG MEANING</span><h1><Cake/> Birthdays</h1><p>Never miss a chance to celebrate your favourite people.</p></div></div>
        <div className="ms-birthday-top-grid">
            <section className="ms-next-birthday"><div><span className="ms-eyebrow">{today.length ? "CELEBRATING TODAY" : "NEXT CELEBRATION"}</span><h2>{today.length ? `${today.length} birthday${today.length > 1 ? "s" : ""} today!` : next ? `${next.days} ${next.days === 1 ? "day" : "days"} to go` : "Your next happy moment is waiting"}</h2><p>{today.length ? today.map(f => f.name).join(", ") : next ? `${next.name}'s birthday is on ${next.next.toLocaleDateString("en-IN", { day: "numeric", month: "long" })}.` : "Add birthdays from the Friends section."}</p>{next && <div className="ms-next-person"><Avatar person={next}/><b>{next.name}</b><span>{next.next.toLocaleDateString("en-IN", { day: "numeric", month: "long" })}</span></div>}</div><div className="ms-cake-art">🎂<span>✦</span><i>🎈</i></div></section>
            <section className="ms-month-agenda"><h3><CalendarDays size={18}/> This month</h3>{thisMonth.length ? thisMonth.slice(0, 4).map(f => <div key={f._id}><b>{new Date(f.birthDate).getDate()} {new Date(f.birthDate).toLocaleDateString("en-IN", { month: "short" })}</b><span>{f.name}</span></div>) : <p>No birthdays this month.</p>}</section>
            <section className="ms-birthday-overview"><h3><Heart size={17}/> Birthday overview</h3><div className="ms-overview-number"><strong>{list.length}</strong><span>saved birthdays</span></div><div className="ms-overview-bars"><span style={{ width: `${list.length ? (list.filter(f => f.days <= 30).length / list.length) * 100 : 0}%` }}/></div><small>{list.filter(f => f.days <= 30).length} coming in the next 30 days</small></section>
        </div>
        <div className="ms-birthday-layout">
            <section className="ms-birthday-list"><div className="ms-list-heading"><div><h2>Upcoming birthdays</h2><p>{visible.length} people · nearest first</p></div><div className="ms-birthday-filters"><button className={view === "all" ? "active" : ""} onClick={() => setView("all")}>All</button><button className={view === "30" ? "active" : ""} onClick={() => setView("30")}>30 days</button><button className={view === "90" ? "active" : ""} onClick={() => setView("90")}>90 days</button></div></div>
                {visible.length ? <div className="ms-birthday-cards">{visible.map(f => <motion.article {...fade} layout key={f._id} className="ms-birthday-card"><Avatar person={f}/><div className="ms-birthday-card-info"><b>{f.name}</b><span><Cake size={13}/>{f.next.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span></div><strong>{f.days === 0 ? "Today" : f.days === 1 ? "Tomorrow" : `${f.days} days`}</strong></motion.article>)}</div> : <div className="ms-empty"><Cake size={30}/><h3>No birthdays here yet</h3><p>Add a date of birth in a friend's profile to see it here.</p></div>}
            </section>
            <aside className="ms-mini-calendar"><div className="ms-calendar-head"><button onClick={() => shiftMonth(-1)} aria-label="Previous month">‹</button><h3>{monthName}</h3><button onClick={() => shiftMonth(1)} aria-label="Next month">›</button></div><div className="ms-calendar-grid">{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => <b key={d}>{d}</b>)}{Array.from({ length: monthStart }, (_, i) => <span key={`blank-${i}`}/>)}{Array.from({ length: daysInMonth }, (_, i) => { const day = i + 1; const people = birthdaysOn(day); return <button key={day} className={`${people.length ? "has-birthday" : ""} ${new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year ? "is-today" : ""}`} title={people.map(f => f.name).join(", ") || ""}>{day}{people.length > 0 && <i/>}</button>; })}</div><div className="ms-calendar-legend"><span><i/> Birthday</span><span><i/> Today</span></div></aside>
        </div>
    </div>;
}

export function Calendar() {
    return (
        <>
            <Heading
                eyebrow="TIME & TRADITIONS"
                title="Gujarati Calendar"
                description="2027 Gujarati Panchang · Tithi, Paksha, festivals, Ekadashi and Choghadiya."
            />
            <PanchangCalendar />
        </>
    );
}
export function Exams() {
    const [papers, setPapers] = useState([]),
        [aiStatus, setAiStatus] = useState(null),
        [show, setShow] = useState(false),
        [busy, setBusy] = useState(false),
        [file, setFile] = useState(null),
        [activePaper, setActivePaper] = useState(null),
        [editingPaper, setEditingPaper] = useState(null),
        [editForm, setEditForm] = useState({
            title: "",
            exam: "NTPC",
            level: "Graduate",
            year: "2026",
            language: "Hindi",
        });
    const attemptStarted = useRef(false);
    const [subjectFilter, setSubjectFilter] = useState("All");
    const [answers, setAnswers] = useState({}),
        [showResults, setShowResults] = useState(false),
        [mode, setMode] = useState("practice"),
        [modeStarted, setModeStarted] = useState(false),
        [remaining, setRemaining] = useState(5400),
        [submitted, setSubmitted] = useState(false),
        [attemptResult, setAttemptResult] = useState(null),
        [attemptSaving, setAttemptSaving] = useState(false);
    const [form, setForm] = useState({
        exam: "NTPC",
        level: "Graduate",
        subject: "Full paper",
        paperName: "",
        year: "2026",
        language: "Hindi",
    });
    async function load() {
        try {
            setPapers((await api.get("/exams")).data.papers || []);
        } catch {
            toast.error(
                "Could not load saved papers. Check that the backend is running.",
            );
        }
    }
    useEffect(() => {
        load();
        api.get("/exams/ai-status")
            .then((r) => setAiStatus(r.data))
            .catch(() =>
                setAiStatus({
                    configured: false,
                    message: "Could not check Gemini connection.",
                }),
            );
    }, []);
    useEffect(() => {
        const hasPending = papers.some((p) =>
            ["pending", "processing"].includes(p.processingStatus),
        );
        if (!hasPending) return;
        const timer = setInterval(load, 2200);
        return () => clearInterval(timer);
    }, [papers]);
    async function renamePaper(p) {
        setEditingPaper(p);
        setEditForm({
            title: p.title || p.paperName || "",
            exam: p.exam || "NTPC",
            level: p.level || "Graduate",
            year: String(p.year || "2026"),
            language: p.language || "Hindi",
        });
    }
    async function savePaperName() {
        if (!editingPaper) return;
        try {
            await api.patch(`/exams/${editingPaper._id}`, {
                ...editForm,
                year: Number(editForm.year) || undefined,
            });
            toast.success("Paper updated");
            setEditingPaper(null);
            load();
        } catch (e) {
            toast.error(e.response?.data?.message || "Could not update paper");
        }
    }
    async function deletePaper(p) {
        if (
            !window.confirm(
                `Delete “${p.title || p.paperName}” and its saved attempts? This cannot be undone.`,
            )
        )
            return;
        try {
            await api.delete(`/exams/${p._id}`);
            toast.success("Paper deleted");
            load();
        } catch (e) {
            toast.error(e.response?.data?.message || "Could not delete paper");
        }
    }
    async function openPaper(id) {
        try {
            const { data } = await api.get(`/exams/${id}`);
            setActivePaper(data.paper);
            setSubjectFilter("All");
            setAnswers({});
            setShowResults(false);
            setMode("practice");
            setModeStarted(false);
            setSubmitted(false);
            setAttemptResult(null);
            attemptStarted.current = false;
            setRemaining((data.paper.durationMinutes || 90) * 60);
        } catch (e) {
            toast.error(e.response?.data?.message || "Could not open paper");
        }
    }
    async function upload(e) {
        e.preventDefault();
        if (!file) return toast.error("Choose a PDF first");
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v));
        fd.append("file", file);
        setBusy(true);
        try {
            const { data } = await api.post("/exams/upload", fd);
            toast.success(
                data.message || "Upload received. Processing started.",
            );
            setShow(false);
            setFile(null);
            setForm({ ...form, paperName: "" });
            load();
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Paper processing failed",
            );
        } finally {
            setBusy(false);
        }
    }
    function startMode(nextMode) {
        setMode(nextMode);
        setModeStarted(true);
        setSubmitted(false);
        setShowResults(false);
        setAttemptResult(null);
        attemptStarted.current = false;
        setRemaining((activePaper?.durationMinutes || 90) * 60);
    }
    function submitAttempt() {
        if (submitted) return;
        setSubmitted(true);
        setShowResults(true);
    }
    useEffect(() => {
        if (!activePaper || !modeStarted || mode !== "test" || submitted)
            return;
        const timer = setInterval(
            () =>
                setRemaining((v) => {
                    if (v <= 1) {
                        clearInterval(timer);
                        setSubmitted(true);
                        setShowResults(true);
                        return 0;
                    }
                    return v - 1;
                }),
            1000,
        );
        return () => clearInterval(timer);
    }, [activePaper, modeStarted, mode, submitted]);
    useEffect(() => {
        if (
            !activePaper ||
            !submitted ||
            attemptResult ||
            attemptStarted.current
        )
            return;
        attemptStarted.current = true;
        let cancelled = false;
        setAttemptSaving(true);
        api.post(`/exams/${activePaper._id}/attempts`, {
            answers,
            mode,
            timeTakenSeconds: Math.max(
                0,
                (activePaper?.durationMinutes || 90) * 60 - remaining,
            ),
        })
            .then(({ data }) => {
                if (!cancelled) setAttemptResult(data.attempt);
            })
            .catch((e) => {
                if (!cancelled) {
                    attemptStarted.current = false;
                    toast.error(
                        e.response?.data?.message || "Could not save attempt",
                    );
                }
            })
            .finally(() => {
                if (!cancelled) setAttemptSaving(false);
            });
        return () => {
            cancelled = true;
        };
    }, [submitted]);
    const questions = activePaper?.questions || [];
    const subjectNames = [
        "All",
        ...new Set(questions.map((q) => q.subject || "Other")),
    ];
    const visibleQuestions = questions
        .map((q, i) => ({ q, i }))
        .filter(
            ({ q }) =>
                subjectFilter === "All" ||
                (q.subject || "Other") === subjectFilter,
        );
    const answered = Object.keys(answers).length;
    const formatTime = (n) =>
        `${String(Math.floor(n / 3600)).padStart(2, "0")}:${String(Math.floor((n % 3600) / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
    return (
        <>
            <Heading
                eyebrow="LEARN WITH PURPOSE"
                title="Exam Preparation"
                description="Your personal RRB question bank and practice space."
                action={
                    <button
                        className="primary-small"
                        onClick={() => setShow(true)}
                    >
                        <Plus size={16} /> Upload paper PDF
                    </button>
                }
            />
            <div className="exam-hero">
                <div>
                    <span className="eyebrow">YOUR STUDY WORKSPACE</span>
                    <h2>Prepare. Practice. Progress.</h2>
                    <p>
                        Turn your previous papers into a reusable question bank
                        and practice at your own pace.
                    </p>
                </div>
                <div className="exam-hero-icon">
                    <GraduationCap size={54} />
                </div>
            </div>
            <div className="ai-status-strip">
                <div>
                    <b>Gemini extraction connection</b>
                    <small>
                        {aiStatus
                            ? !aiStatus.configured
                                ? aiStatus.message
                                : aiStatus.reachable
                                  ? aiStatus.primaryAvailable
                                      ? `Connected · ${aiStatus.primary}${aiStatus.fallbackAvailable ? ` / fallback ${aiStatus.fallback}` : ""}`
                                      : aiStatus.fallbackAvailable
                                        ? `Primary model unavailable; fallback ${aiStatus.fallback} is available.`
                                        : "API reachable, but neither configured model is listed for generateContent."
                                  : aiStatus.message
                            : "Checking Google AI availability…"}
                    </small>
                </div>
                <span
                    className={`ai-status-dot ${aiStatus?.reachable && (aiStatus?.primaryAvailable || aiStatus?.fallbackAvailable) ? "online" : "offline"}`}
                />
            </div>
            <div className="exam-categories">
                {[
                    ["RRB NTPC", "Graduate & Undergraduate", "NTPC"],
                    ["RRB Group D", "Level 1 recruitment", "Group D"],
                    ["RRB ALP", "Assistant Loco Pilot", "ALP"],
                    ["RRB Technician", "Technician recruitment", "Technician"],
                ].map(([title, sub, tag]) => (
                    <div className="exam-category" key={title}>
                        <span className="exam-tag">{tag}</span>
                        <h3>{title}</h3>
                        <p>{sub}</p>
                        <span className="coming-label">
                            {papers.filter((p) => p.exam === tag).length} papers
                            saved
                        </span>
                    </div>
                ))}
            </div>
            <div className="exam-paper-section">
                <div className="panel-heading">
                    <div>
                        <h3>Your question papers</h3>
                        <p>
                            Each uploaded PDF becomes a reusable question bank.
                        </p>
                    </div>
                </div>
                {papers.length ? (
                    <div className="paper-grid">
                        {papers.map((p) => (
                            <article className="paper-card" key={p._id}>
                                <div className="paper-card-icon">
                                    <BookOpen size={22} />
                                </div>
                                <div className="paper-card-copy">
                                    <h3>{p.paperName}</h3>
                                    <p>
                                        {p.exam} · {p.level} · {p.year}
                                    </p>
                                    <small>
                                        {p.questionCount || 0} questions ·{" "}
                                        {p.processingStatus === "review"
                                            ? "Ready · review answers"
                                            : p.processingStatus === "ready"
                                              ? "Ready to practice"
                                              : p.processingStatus || "Pending"}
                                    </small>
                                    {["pending", "processing"].includes(
                                        p.processingStatus,
                                    ) && (
                                        <div className="paper-progress">
                                            <div className="paper-progress-track">
                                                <i
                                                    style={{
                                                        width: `${p.progressPercent || 1}%`,
                                                    }}
                                                />
                                            </div>
                                            <span>
                                                {p.progressPercent || 1}% ·{" "}
                                                {p.processedPages || 0}/
                                                {p.totalPages || "?"} pages ·{" "}
                                                {p.processingNote ||
                                                    "Processing PDF…"}
                                            </span>
                                        </div>
                                    )}
                                    {p.processingStatus === "failed" && (
                                        <small className="paper-error-note">
                                            {p.processingNote ||
                                                "Processing failed"}
                                        </small>
                                    )}
                                </div>
                                <div className="paper-card-actions">
                                    <button
                                        className="secondary-btn"
                                        onClick={() => openPaper(p._id)}
                                        disabled={!p.questionCount}
                                    >
                                        Open
                                    </button>
                                    <button
                                        className="paper-action-btn"
                                        title="Edit paper details"
                                        onClick={() => renamePaper(p)}
                                    >
                                        <Edit3 size={14} /> Edit
                                    </button>
                                    <button
                                        className="paper-action-btn delete"
                                        title="Delete paper and attempts"
                                        onClick={() => deletePaper(p)}
                                    >
                                        <Trash2 size={14} /> Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="exam-empty">
                        <div className="empty-icon">
                            <BookOpen size={26} />
                        </div>
                        <h3>Your question bank is waiting</h3>
                        <p>
                            Upload a PDF to start creating subject-wise practice
                            papers.
                        </p>
                        <button
                            className="primary-small"
                            onClick={() => setShow(true)}
                        >
                            <Upload size={15} /> Upload first PDF
                        </button>
                    </div>
                )}
            </div>
            <div className="calendar-notice">
                <Sparkles size={20} />
                <div>
                    <b>Smart PDF extraction</b>
                    <p>
                        Gemini reads the PDF page-by-page, separates subjects
                        and detects the green-tick correct option. Questions
                        with unclear options or answers are flagged for review.
                        Explanations are not invented when the source does not
                        contain them.
                    </p>
                </div>
            </div>
            {activePaper && (
                <div
                    className="modal-backdrop"
                    onClick={() => setActivePaper(null)}
                >
                    <div
                        className="modal practice-modal exam-session-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-head">
                            <div>
                                <h2>{activePaper.title}</h2>
                                <p>
                                    {activePaper.exam} · {questions.length}{" "}
                                    questions · {activePaper.processingStatus}
                                </p>
                            </div>
                            <button
                                className="icon-button"
                                onClick={() => setActivePaper(null)}
                            >
                                ✕
                            </button>
                        </div>
                        {!modeStarted ? (
                            <div className="exam-mode-picker">
                                <h3>Choose your study mode</h3>
                                <p>
                                    Practice mode reveals answers for learning.
                                    Test mode follows an exam-style timer and
                                    shows the result after submission.
                                </p>
                                <div className="exam-mode-cards">
                                    <button
                                        onClick={() => startMode("practice")}
                                    >
                                        <BookOpen size={23} />
                                        <b>Practice Mode</b>
                                        <small>
                                            Check answers and explanations after
                                            attempting.
                                        </small>
                                    </button>
                                    <button onClick={() => startMode("test")}>
                                        <Clock3 size={23} />
                                        <b>Real Exam Mode</b>
                                        <small>
                                            {activePaper.durationMinutes || 90}{" "}
                                            minute timer · +1 / −⅓ marking ·
                                            result after submit.
                                        </small>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="exam-session-toolbar">
                                    <div>
                                        <b>
                                            {mode === "test"
                                                ? "Timed test"
                                                : "Practice session"}
                                        </b>
                                        <small>
                                            {answered} / {questions.length}{" "}
                                            answered
                                        </small>
                                    </div>
                                    {mode === "test" && (
                                        <span
                                            className={`exam-timer ${remaining < 300 ? "urgent" : ""}`}
                                        >
                                            <Clock3 size={15} />
                                            {formatTime(remaining)}
                                        </span>
                                    )}
                                </div>
                                {mode === "test" && (
                                    <nav
                                        className="question-palette"
                                        aria-label="Question navigation"
                                    >
                                        {questions.map((q, i) => (
                                            <a
                                                key={i}
                                                href={`#exam-question-${i}`}
                                                className={
                                                    answers[i] ? "answered" : ""
                                                }
                                            >
                                                {q.questionNumber || i + 1}
                                            </a>
                                        ))}
                                    </nav>
                                )}
                                <div className="subject-filter-row">
                                    {subjectNames.map((name) => (
                                        <button
                                            type="button"
                                            key={name}
                                            className={`subject-filter-chip ${subjectFilter === name ? "active" : ""}`}
                                            onClick={() =>
                                                setSubjectFilter(name)
                                            }
                                        >
                                            {name}
                                            {name === "All"
                                                ? ` (${questions.length})`
                                                : ` (${questions.filter((q) => (q.subject || "Other") === name).length})`}
                                        </button>
                                    ))}
                                </div>
                                <div className="practice-question-list">
                                    {visibleQuestions.map(({ q, i }) => (
                                        <section
                                            className="practice-question"
                                            id={`exam-question-${i}`}
                                            key={q._id || i}
                                        >
                                            <div className="practice-q-meta">
                                                <span>
                                                    Question{" "}
                                                    {q.questionNumber || i + 1}{" "}
                                                    {q.sourcePage
                                                        ? `· Page ${q.sourcePage}`
                                                        : ""}
                                                </span>
                                                <b>{q.subject || "Other"}</b>
                                            </div>
                                            <h3>{q.question}</h3>
                                            <div className="practice-options">
                                                {(q.options || []).map(
                                                    (opt, j) => (
                                                        <label
                                                            className={`practice-option ${answers[i] === opt ? "chosen" : ""} ${showResults && q.correctAnswer === opt ? "correct" : ""} ${showResults && answers[i] === opt && q.correctAnswer !== opt ? "wrong" : ""}`}
                                                            key={j}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name={`q-${i}`}
                                                                disabled={
                                                                    submitted
                                                                }
                                                                checked={
                                                                    answers[
                                                                        i
                                                                    ] === opt
                                                                }
                                                                onChange={() =>
                                                                    setAnswers(
                                                                        (
                                                                            prev,
                                                                        ) => ({
                                                                            ...prev,
                                                                            [i]: opt,
                                                                        }),
                                                                    )
                                                                }
                                                            />
                                                            {opt}
                                                        </label>
                                                    ),
                                                )}
                                            </div>
                                            {showResults && (
                                                <div className="answer-explanation">
                                                    <b>
                                                        Correct answer:{" "}
                                                        {q.correctAnswer ||
                                                            "Not found in source — needs manual review"}
                                                    </b>
                                                    {q.explanation && (
                                                        <p>{q.explanation}</p>
                                                    )}
                                                    {q.needsReview && (
                                                        <p>
                                                            ⚠ Please verify
                                                            this answer against
                                                            the original PDF.
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                        </section>
                                    ))}
                                </div>
                                <div className="practice-footer">
                                    <span>
                                        {answered} of {questions.length}{" "}
                                        answered{" "}
                                        {attemptSaving
                                            ? "· Saving result..."
                                            : ""}
                                    </span>
                                    {!submitted ? (
                                        <button
                                            className="primary-small"
                                            onClick={submitAttempt}
                                        >
                                            {mode === "test"
                                                ? "Submit test"
                                                : "Finish & show answers"}
                                        </button>
                                    ) : (
                                        <div className="attempt-summary">
                                            {attemptResult ? (
                                                <>
                                                    <b>
                                                        Score:{" "}
                                                        {Number(
                                                            attemptResult.score ||
                                                                0,
                                                        ).toFixed(2)}
                                                    </b>
                                                    <span>
                                                        {attemptResult.correct}{" "}
                                                        correct ·{" "}
                                                        {attemptResult.wrong}{" "}
                                                        wrong ·{" "}
                                                        {
                                                            attemptResult.unanswered
                                                        }{" "}
                                                        unanswered
                                                    </span>
                                                </>
                                            ) : (
                                                <b>Attempt submitted</b>
                                            )}
                                            <button
                                                className="secondary-btn"
                                                onClick={() => {
                                                    setActivePaper(null);
                                                    load();
                                                }}
                                            >
                                                Close
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
            {editingPaper && (
                <div
                    className="modal-backdrop"
                    onClick={() => setEditingPaper(null)}
                >
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-head">
                            <div>
                                <h2>Edit paper</h2>
                                <p>
                                    Update the paper details shown in your
                                    question bank.
                                </p>
                            </div>
                            <button
                                className="icon-button"
                                onClick={() => setEditingPaper(null)}
                            >
                                ✕
                            </button>
                        </div>
                        <form
                            className="friend-form"
                            onSubmit={(e) => {
                                e.preventDefault();
                                savePaperName();
                            }}
                        >
                            <label className="field full-field">
                                <span>Paper name</span>
                                <input
                                    className="plain-input"
                                    value={editForm.title}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            title: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </label>
                            <label className="field">
                                <span>Exam</span>
                                <select
                                    className="plain-input"
                                    value={editForm.exam}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            exam: e.target.value,
                                        })
                                    }
                                >
                                    <option value="NTPC">RRB NTPC</option>
                                    <option value="Group D">RRB Group D</option>
                                    <option value="ALP">RRB ALP</option>
                                    <option value="Technician">
                                        RRB Technician
                                    </option>
                                </select>
                            </label>
                            <label className="field">
                                <span>Level</span>
                                <select
                                    className="plain-input"
                                    value={editForm.level}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            level: e.target.value,
                                        })
                                    }
                                >
                                    <option>Graduate</option>
                                    <option>Undergraduate</option>
                                    <option>Level 1</option>
                                    <option>CBT 1</option>
                                    <option>CBT 2</option>
                                    <option>Other</option>
                                </select>
                            </label>
                            <label className="field">
                                <span>Year</span>
                                <input
                                    className="plain-input"
                                    value={editForm.year}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            year: e.target.value,
                                        })
                                    }
                                />
                            </label>
                            <label className="field">
                                <span>Language</span>
                                <select
                                    className="plain-input"
                                    value={editForm.language}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            language: e.target.value,
                                        })
                                    }
                                >
                                    <option>Hindi</option>
                                    <option>English</option>
                                    <option>Gujarati</option>
                                    <option>Bilingual</option>
                                </select>
                            </label>
                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="secondary-btn"
                                    onClick={() => setEditingPaper(null)}
                                >
                                    Cancel
                                </button>
                                <button className="primary-small">
                                    Save changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {show && (
                <div
                    className="modal-backdrop"
                    onClick={() => !busy && setShow(false)}
                >
                    <div
                        className="modal exam-upload-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-head">
                            <div>
                                <h2>Upload question paper</h2>
                                <p>
                                    PDF will be processed in small page batches
                                    for reliable extraction.
                                </p>
                            </div>
                            <button
                                className="icon-button"
                                onClick={() => setShow(false)}
                            >
                                ✕
                            </button>
                        </div>
                        <form className="friend-form" onSubmit={upload}>
                            <label className="field">
                                <span>Exam</span>
                                <select
                                    className="plain-input"
                                    value={form.exam}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            exam: e.target.value,
                                        })
                                    }
                                >
                                    <option value="NTPC">RRB NTPC</option>
                                    <option value="Group D">RRB Group D</option>
                                    <option value="ALP">RRB ALP</option>
                                    <option value="Technician">
                                        RRB Technician
                                    </option>
                                </select>
                            </label>
                            <label className="field">
                                <span>Level</span>
                                <select
                                    className="plain-input"
                                    value={form.level}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            level: e.target.value,
                                        })
                                    }
                                >
                                    <option>Graduate</option>
                                    <option>Undergraduate</option>
                                    <option>Level 1</option>
                                    <option>CBT 1</option>
                                    <option>CBT 2</option>
                                    <option>Other</option>
                                </select>
                            </label>
                            <label className="field">
                                <span>Paper / Subject type</span>
                                <select
                                    className="plain-input"
                                    value={form.subject}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            subject: e.target.value,
                                        })
                                    }
                                >
                                    <option>Full paper</option>
                                    <option>Mathematics</option>
                                    <option>
                                        General Intelligence & Reasoning
                                    </option>
                                    <option>General Awareness</option>
                                    <option>General Science</option>
                                </select>
                            </label>
                            <label className="field">
                                <span>Year</span>
                                <input
                                    className="plain-input"
                                    value={form.year}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            year: e.target.value,
                                        })
                                    }
                                />
                            </label>
                            <label className="field full-field">
                                <span>Paper name</span>
                                <input
                                    className="plain-input"
                                    placeholder="e.g. NTPC CBT 1 Mock Paper 01"
                                    value={form.paperName}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            paperName: e.target.value,
                                        })
                                    }
                                    required
                                />
                            </label>
                            <label className="field">
                                <span>Language</span>
                                <select
                                    className="plain-input"
                                    value={form.language}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            language: e.target.value,
                                        })
                                    }
                                >
                                    <option>Hindi</option>
                                    <option>English</option>
                                    <option>Gujarati</option>
                                    <option>Bilingual</option>
                                </select>
                            </label>
                            <label className="field">
                                <span>PDF file</span>
                                <input
                                    className="plain-input"
                                    type="file"
                                    accept="application/pdf,.pdf"
                                    onChange={(e) =>
                                        setFile(e.target.files?.[0] || null)
                                    }
                                    required
                                />
                            </label>
                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="secondary-btn"
                                    onClick={() => setShow(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="primary-small"
                                    disabled={busy}
                                >
                                    {busy
                                        ? "Processing PDF pages with Gemini..."
                                        : "Upload & process"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
export function Profile() {
    const { user } = useAuth();
    return (
        <>
            <Heading
                eyebrow="YOUR ACCOUNT"
                title="My Profile"
                description="Your personal account details."
            />
            <div className="panel profile-panel">
                <div className="profile-avatar">
                    {user?.name?.[0]?.toUpperCase()}
                </div>
                <div>
                    <h2>{user?.name}</h2>
                    <p>{user?.email}</p>
                    <span className="verified-pill">
                        Verified owner account
                    </span>
                </div>
            </div>
            <div className="calendar-notice">
                <Users size={20} />
                <div>
                    <b>Private personal workspace</b>
                    <p>
                        This application is configured for a single owner
                        account. Profile editing and avatar management can be
                        added in the next account-settings iteration.
                    </p>
                </div>
            </div>
        </>
    );
}
export function Settings() {
    return (
        <>
            <Heading
                eyebrow="MAKE IT YOURS"
                title="Settings"
                description="Manage your personal workspace preferences."
            />
            <div className="settings-list">
                <div className="setting-row">
                    <div>
                        <b>Appearance</b>
                        <small>
                            Light theme is enabled for a calm, clear workspace.
                        </small>
                    </div>
                    <span className="setting-value">Light</span>
                </div>
                <div className="setting-row">
                    <div>
                        <b>Calendar location</b>
                        <small>Used for local Panchang calculations.</small>
                    </div>
                    <span className="setting-value">Ahmedabad, Gujarat</span>
                </div>
                <div className="setting-row">
                    <div>
                        <b>Account mode</b>
                        <small>Only the owner can register and sign in.</small>
                    </div>
                    <span className="setting-value">Single user</span>
                </div>
            </div>
        </>
    );
}
