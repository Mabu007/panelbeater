import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useHistory, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  CreditCard,
  Headphones,
  LifeBuoy,
  MapPin,
  ShieldCheck,
  Truck,
  Wrench,
  XCircle
} from "lucide-react";
import { MemberFrame, PublicFrame, Field, SelectField, PrimaryButton, AlertMessage, StatusPill } from "./components";
import { auth, db, firebaseReady, membershipPrice, companyPhone, companyEmail } from "./firebase";
import { useAuth } from "./auth";

const monthlyPrice = membershipPrice ? Number(membershipPrice) : null;

function formatMoney(value: number | string | null | undefined) {
  if (value === null || value === undefined || value === "") return "Price to be confirmed";
  return new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(Number(value));
}

function dateLabel(value: any) {
  const date = value?.toDate ? value.toDate() : value instanceof Date ? value : null;
  return date ? new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", year: "numeric" }).format(date) : "To be confirmed";
}

function useMembership(uid?: string) {
  const [membership, setMembership] = useState<any>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!db || !uid) {
      setReady(true);
      return;
    }
    return onSnapshot(
      doc(db, "memberships", uid),
      (snapshot) => {
        setMembership(snapshot.exists() ? snapshot.data() : null);
        setReady(true);
      },
      () => setReady(true)
    );
  }, [uid]);

  return { membership, ready };
}

function Animated({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function WelcomePage() {
  const { user } = useAuth();
  return (
    <PublicFrame>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="pulse-dot" /> VEHICLE SUPPORT MEMBERSHIP</div>
          <h1>Good to go.<br /><span>When life gets in the way.</span></h1>
          <p className="hero-description">
            From roadside trouble to accident recovery and bodywork support, get a direct line to the vehicle services you may need.
          </p>
          <div className="hero-actions">
            <Link to={user ? "/app" : "/join"} className="primary-button hero-cta">
              {user ? "Open my membership" : "Explore membership"} <ArrowUpRight size={18} />
            </Link>
            <a href="#how-it-works" className="text-link">How it works <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-proof">
            <div className="proof-icon"><ShieldCheck size={18} /></div>
            <span>Support for the moments you didn't plan for.</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-glow" />
          <div className="hero-road">
            <div className="road-line" />
            <div className="road-line road-line-two" />
          </div>
          <div className="hero-car">
            <div className="car-roof" />
            <div className="car-body" />
            <div className="car-window" />
            <div className="car-light" />
            <div className="car-wheel wheel-left" />
            <div className="car-wheel wheel-right" />
          </div>
          <div className="floating-chip chip-top"><span className="chip-icon"><Truck size={16} /></span><span><b>Towing support</b><small>When you need a hand</small></span></div>
          <div className="floating-chip chip-bottom"><span className="chip-icon chip-icon-lime"><Wrench size={16} /></span><span><b>Vehicle care</b><small>One place to get started</small></span></div>
          <div className="hero-visual-label">YOUR NEXT JOURNEY, BACK ON TRACK.</div>
        </div>
      </section>

      <section className="trust-strip">
        <span>MORE THAN A MEMBERSHIP</span>
        <div><ShieldCheck size={17} /> Roadside help</div>
        <div><CarFront size={17} /> Vehicle care</div>
        <div><Headphones size={17} /> Human support</div>
      </section>

      <section className="public-section" id="how-it-works">
        <div className="section-intro">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>One membership.<br /><span>More peace of mind.</span></h2>
          <p>Get set up before you need us. When something happens, your member app is ready to help you take the next step.</p>
        </div>
        <div className="steps-grid">
          {[
            ["01", "Become a member", "Create your account, add your vehicle and choose the monthly membership."],
            ["02", "Keep your membership active", "Your recurring subscription keeps your member access up to date."],
            ["03", "Request assistance", "Tell us what happened, share your location and follow your request."]
          ].map(([number, title, description], index) => (
            <Animated delay={index * 0.08} key={number}>
              <article className="step-card">
                <span className="step-number">{number}</span>
                <div className="step-line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            </Animated>
          ))}
        </div>
      </section>

      <section className="services-section">
        <div className="section-intro section-intro-light">
          <p className="eyebrow">MEMBER SERVICES</p>
          <h2>Help for the<br /><span>road ahead.</span></h2>
          <p>Choose the kind of support you need. Availability and eligibility are governed by the membership terms.</p>
        </div>
        <div className="service-cards">
          <article className="service-card service-card-featured">
            <div className="service-card-icon"><Truck size={22} /></div>
            <span className="service-index">01 / ROADSIDE</span>
            <h3>Towing & recovery</h3>
            <p>Request assistance when your vehicle cannot continue its journey.</p>
            <ArrowUpRight size={19} className="service-arrow" />
          </article>
          <article className="service-card">
            <div className="service-card-icon"><Wrench size={22} /></div>
            <span className="service-index">02 / REPAIRS</span>
            <h3>Panelbeating</h3>
            <p>Get connected to bodywork assessment and repair support.</p>
            <ArrowUpRight size={19} className="service-arrow" />
          </article>
          <article className="service-card">
            <div className="service-card-icon"><LifeBuoy size={22} /></div>
            <span className="service-index">03 / ASSISTANCE</span>
            <h3>Accident support</h3>
            <p>Start a support request and let the team understand what happened.</p>
            <ArrowUpRight size={19} className="service-arrow" />
          </article>
        </div>
      </section>

      <section className="membership-callout">
        <div>
          <p className="eyebrow">GET READY BEFORE YOU NEED US</p>
          <h2>Your vehicle deserves<br /><span>a support system.</span></h2>
          <p>Join, add your vehicle and keep your membership close at hand.</p>
        </div>
        <div className="membership-callout-action">
          <div className="price-preview">
            <span>Monthly membership</span>
            <strong>{formatMoney(monthlyPrice)}<small>{monthlyPrice ? "/ month" : ""}</small></strong>
          </div>
          <Link to="/join" className="primary-button">Become a member <ArrowUpRight size={18} /></Link>
          <small>Recurring card payment via PayFast. Terms and eligibility apply.</small>
        </div>
      </section>
      <div className="public-legal-note">Service availability, limits, waiting periods, excesses and exclusions are defined in the company's membership agreement. This app does not promise unlimited repairs or towing.</div>
    </PublicFrame>
  );
}

export function JoinPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [registration, setRegistration] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const { user } = useAuth();
  const termsVersion = import.meta.env.VITE_MEMBERSHIP_TERMS_VERSION as string | undefined;
  const termsReady = Boolean(termsVersion);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setInfo("");
    if (!firebaseReady || !auth || !db) {
      setError("Membership registration is not connected yet. The company must configure Firebase before customers can create accounts.");
      return;
    }
    if (!termsReady) {
      setError("The company has not published the final membership agreement yet. Checkout is disabled until the approved terms are configured.");
      return;
    }
    if (!accepted) {
      setError("Please confirm that you have read the membership terms before continuing.");
      return;
    }
    setBusy(true);
    try {
      let member = auth.currentUser;
      if (!member) {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        member = credential.user;
      }
      await setDoc(doc(db, "users", member.uid), {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        email: member.email || email.trim(),
        vehicle: {
          make: vehicleMake.trim(),
          model: vehicleModel.trim(),
          registration: registration.trim().toUpperCase()
        },
        updatedAt: serverTimestamp()
      }, { merge: true });

      const idToken = await member.getIdToken();
      const response = await fetch("/api/payfast/create", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ planId: "monthly", termsVersion })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "We could not start your secure checkout.");
      const form = document.createElement("form");
      form.method = "POST";
      form.action = payload.checkoutUrl;
      form.style.display = "none";
      Object.entries(payload.fields as Record<string, string>).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Something went wrong. Please try again.";
      if (message.includes("email-already-in-use")) {
        setError("An account already exists for this email. Sign in first, then return here to continue.");
      } else if (message.includes("weak-password")) {
        setError("Please use a password with at least 6 characters.");
      } else {
        setError(message);
      }
      if (auth.currentUser) setInfo("Your account is ready. You can retry checkout or sign in later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PublicFrame compact>
      <div className="auth-layout join-layout">
        <div className="auth-intro">
          <p className="eyebrow">MEMBERSHIP ENROLMENT</p>
          <h1>Let's get you<br /><span>road-ready.</span></h1>
          <p>Create your member profile and register your vehicle. Your subscription begins after secure payment confirmation.</p>
          <div className="join-includes">
            <div><Check size={17} /> A personal member dashboard</div>
            <div><Check size={17} /> Simple service requests</div>
            <div><Check size={17} /> Membership and payment status</div>
          </div>
          <div className="join-price-card">
            <div><span>Monthly membership</span><strong>{formatMoney(monthlyPrice)}<small>{monthlyPrice ? " / month" : ""}</small></strong></div>
            <span className="price-note">Secure recurring payment</span>
          </div>
        </div>
        <div className="auth-card join-card">
          <div className="auth-card-top"><span className="eyebrow">01 — YOUR DETAILS</span><span className="secure-label"><ShieldCheck size={14} /> SECURE ENROLMENT</span></div>
          <h2>Create your account</h2>
          <p className="auth-subtitle">A few details and you're on your way.</p>
          {error && <AlertMessage>{error}</AlertMessage>}
          {info && <AlertMessage tone="info">{info}</AlertMessage>}
          {!firebaseReady && <AlertMessage tone="info">Firebase is not configured yet. Set the VITE_FIREBASE_* values to enable registration.</AlertMessage>}
          {!termsReady && <AlertMessage tone="info">Membership checkout is disabled until the company publishes and configures its approved membership agreement.</AlertMessage>}
          <form onSubmit={submit} className="form-stack">
            <div className="form-grid">
              <Field label="First name" value={firstName} onChange={setFirstName} placeholder="First name" autoComplete="given-name" required />
              <Field label="Last name" value={lastName} onChange={setLastName} placeholder="Last name" autoComplete="family-name" required />
            </div>
            <Field label="Email address" value={email} onChange={setEmail} placeholder="you@example.com" type="email" autoComplete="email" required />
            <Field label="Mobile number" value={phone} onChange={setPhone} placeholder="e.g. 082 123 4567" type="tel" autoComplete="tel" required />
            {!user && <Field label="Create password" value={password} onChange={setPassword} placeholder="At least 6 characters" type="password" autoComplete="new-password" required />}
            <div className="form-divider"><span>YOUR VEHICLE</span></div>
            <div className="form-grid">
              <Field label="Make" value={vehicleMake} onChange={setVehicleMake} placeholder="Toyota" required />
              <Field label="Model" value={vehicleModel} onChange={setVehicleModel} placeholder="Corolla" required />
            </div>
            <Field label="Registration number" value={registration} onChange={setRegistration} placeholder="e.g. ABC 123 GP" required />
            <label className="check-row">
              <input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
              <span>I have reviewed the <Link to="/terms">membership agreement</Link> and accept its service limits, eligibility rules and recurring monthly billing terms.</span>
            </label>
            <PrimaryButton type="submit" loading={busy} disabled={!accepted || !firebaseReady || !termsReady}>
              Continue to secure payment <ArrowUpRight size={17} />
            </PrimaryButton>
            <div className="payment-trust"><ShieldCheck size={15} /> Card details are entered securely on PayFast. They never pass through this app.</div>
          </form>
          <p className="auth-switch">Already a member? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </PublicFrame>
  );
}

export function LoginPage() {
  const history = useHistory();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!auth) {
      setError("Sign-in is not connected yet. Firebase configuration is required.");
      return;
    }
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      history.replace("/app");
    } catch {
      setError("We couldn't sign you in with those details. Check your email and password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PublicFrame compact>
      <div className="login-layout">
        <div className="auth-intro">
          <p className="eyebrow">WELCOME BACK</p>
          <h1>Your vehicle<br /><span>support starts here.</span></h1>
          <p>Sign in to see your membership, request help and keep your vehicle details up to date.</p>
          <div className="login-side-art"><div className="login-ring" /><CarFront size={104} strokeWidth={1.2} /></div>
        </div>
        <div className="auth-card login-card">
          <div className="auth-card-top"><span className="eyebrow">MEMBER ACCESS</span><span className="secure-label"><ShieldCheck size={14} /> PRIVATE</span></div>
          <h2>Welcome back.</h2>
          <p className="auth-subtitle">Enter your member credentials to continue.</p>
          {error && <AlertMessage>{error}</AlertMessage>}
          <form className="form-stack" onSubmit={submit}>
            <Field label="Email address" value={email} onChange={setEmail} placeholder="you@example.com" type="email" autoComplete="email" required />
            <Field label="Password" value={password} onChange={setPassword} placeholder="Your password" type="password" autoComplete="current-password" required />
            <PrimaryButton type="submit" loading={busy}>Sign in <ArrowRight size={17} /></PrimaryButton>
          </form>
          <p className="auth-switch">New to Panelbeater? <Link to="/join">Become a member</Link></p>
        </div>
      </div>
    </PublicFrame>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const { membership, ready } = useMembership(user?.uid);
  const [profile, setProfile] = useState<any>(null);
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    if (!db || !user) return;
    const profileUnsub = onSnapshot(doc(db, "users", user.uid), (snapshot) => setProfile(snapshot.exists() ? snapshot.data() : null));
    const requestsQuery = query(collection(db, "serviceRequests"), where("uid", "==", user.uid), limit(4));
    const requestsUnsub = onSnapshot(requestsQuery, (snapshot) => {
      setRequests(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    });
    return () => { profileUnsub(); requestsUnsub(); };
  }, [user?.uid]);

  const isActive = membership?.status === "active";
  const firstName = profile?.firstName || user?.displayName?.split(" ")[0] || "Member";

  return (
    <MemberFrame title="Your dashboard" eyebrow="GOOD TO SEE YOU" active="home">
      <Animated>
        <section className="dashboard-welcome">
          <div>
            <p className="welcome-overline">YOUR MEMBER SPACE</p>
            <h2>Welcome back,<br /><span>{firstName}.</span></h2>
            <p>Keep your vehicle moving. We're right here when you need support.</p>
          </div>
          <div className="welcome-art"><div className="welcome-orbit" /><CarFront size={82} strokeWidth={1.15} /></div>
        </section>
      </Animated>

      <Animated delay={0.08}>
        <section className={`membership-status-card ${isActive ? "membership-live" : ""}`}>
          <div className="status-card-head">
            <span className="status-kicker"><span className={isActive ? "live-dot" : "pending-dot"} /> MEMBERSHIP STATUS</span>
            {membership?.status ? <StatusPill status={membership.status} /> : <StatusPill status={ready ? "not_active" : "checking"} />}
          </div>
          {isActive ? (
            <>
              <h3>You're covered by your<br />membership access.</h3>
              <p>Keep your details close and request assistance directly from your dashboard.</p>
              <div className="status-card-meta"><span>Next billing date</span><strong>{dateLabel(membership?.nextBillingAt)}</strong></div>
              <Link to="/membership" className="card-link">View membership <ArrowUpRight size={16} /></Link>
            </>
          ) : (
            <>
              <h3>Your membership<br />is not active yet.</h3>
              <p>{membership?.status === "pending" ? "We're waiting for payment confirmation from PayFast." : "Choose the monthly membership to unlock eligible member service requests."}</p>
              <Link to="/membership" className="card-link">View membership options <ArrowUpRight size={16} /></Link>
            </>
          )}
        </section>
      </Animated>

      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">QUICK ACCESS</p><h2>What do you need?</h2></div></div>
        <div className="quick-action-grid">
          <Link to="/request" className="quick-action quick-action-main"><span className="quick-action-icon"><Truck size={22} /></span><span><b>Request assistance</b><small>Tell us what happened</small></span><ChevronRight size={17} /></Link>
          <Link to="/membership" className="quick-action"><span className="quick-action-icon"><CreditCard size={21} /></span><span><b>Membership</b><small>Plan and billing details</small></span><ChevronRight size={17} /></Link>
          <Link to="/profile" className="quick-action"><span className="quick-action-icon"><CarFront size={21} /></span><span><b>My vehicle</b><small>Keep details current</small></span><ChevronRight size={17} /></Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Your requests</h2></div><Link to="/request" className="small-text-link">New request <ArrowUpRight size={14} /></Link></div>
        {requests.length ? (
          <div className="activity-list">
            {requests.map((request) => (
              <div className="activity-row" key={request.id}>
                <span className="activity-icon"><Wrench size={18} /></span>
                <div className="activity-copy"><b>{request.serviceType}</b><small>{request.location || "Location not supplied"}</small></div>
                <StatusPill status={request.status || "new"} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-activity"><span><CalendarDays size={20} /></span><div><b>No service requests yet</b><p>Your requests and their progress will appear here.</p></div></div>
        )}
      </section>
    </MemberFrame>
  );
}

const serviceOptions = [
  { value: "Towing / vehicle recovery", label: "Towing / vehicle recovery" },
  { value: "Accident assistance", label: "Accident assistance" },
  { value: "Panelbeating assessment", label: "Panelbeating assessment" },
  { value: "Mechanical assistance", label: "Mechanical assistance" },
  { value: "Other vehicle support", label: "Other vehicle support" }
];

export function RequestPage() {
  const { user } = useAuth();
  const { membership, ready } = useMembership(user?.uid);
  const [profile, setProfile] = useState<any>(null);
  const [serviceType, setServiceType] = useState(serviceOptions[0].value);
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!db || !user) return;
    getDoc(doc(db, "users", user.uid)).then((snapshot) => {
      if (!snapshot.exists()) return;
      const data = snapshot.data();
      setProfile(data);
      setPhone(data.phone || "");
    });
  }, [user?.uid]);

  const vehicle = profile?.vehicle || {};
  const isActive = membership?.status === "active";

  function useMyLocation() {
    if (!navigator.geolocation) {
      setError("Location services are not available on this device. Please enter your location manually.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLocation((current) => current || "Current location shared from device");
        setError("");
      },
      () => setError("We couldn't access your location. Please enter it manually."),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!db || !user) {
      setError("Connect Firebase before submitting requests.");
      return;
    }
    if (!isActive) {
      setError("An active membership is required before you can request member services.");
      return;
    }
    setBusy(true);
    try {
      const result = await addDoc(collection(db, "serviceRequests"), {
        uid: user.uid,
        serviceType,
        vehicle: {
          make: vehicle.make || "",
          model: vehicle.model || "",
          registration: vehicle.registration || ""
        },
        phone: phone.trim(),
        location: location.trim(),
        notes: notes.trim(),
        latitude,
        longitude,
        status: "new",
              });
      setSuccess(`Request ${result.id.slice(0, 8).toUpperCase()} has been submitted. The team can now review your details.`);
      setNotes("");
    } catch {
      setError("Your request could not be submitted. Check your connection and active membership, then try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <MemberFrame title="Request assistance" eyebrow="WE'RE HERE TO HELP" active="request">
      <Animated>
        <div className="request-intro-card">
          <div className="request-intro-icon"><LifeBuoy size={24} /></div>
          <div><h2>What happened?</h2><p>Share a few details so the team can understand the support you need.</p></div>
        </div>
      </Animated>
      {!ready ? <div className="inline-loading">Checking membership…</div> : !isActive ? (
        <div className="locked-card">
          <span className="locked-icon"><ShieldCheck size={24} /></span>
          <div><h3>Member access required</h3><p>Activate your monthly membership to submit a service request.</p><Link to="/membership" className="primary-button">View membership <ArrowRight size={16} /></Link></div>
        </div>
      ) : (
        <form className="member-form panel-card" onSubmit={submit}>
          {error && <AlertMessage>{error}</AlertMessage>}
          {success && <AlertMessage tone="success">{success}</AlertMessage>}
          <SelectField label="Type of assistance" value={serviceType} onChange={setServiceType} options={serviceOptions} />
          <div className="vehicle-summary">
            <span className="vehicle-summary-icon"><CarFront size={20} /></span>
            <div><small>REGISTERED VEHICLE</small><b>{[vehicle.make, vehicle.model].filter(Boolean).join(" ") || "Vehicle details not added"}</b><span>{vehicle.registration || "Add registration in your profile"}</span></div>
            <Link to="/profile" aria-label="Edit vehicle"><ArrowUpRight size={17} /></Link>
          </div>
          <Field label="Contact number" value={phone} onChange={setPhone} type="tel" placeholder="Best number to reach you" required />
          <label className="field-wrap">
            <span className="field-label">Where is your vehicle?</span>
            <textarea className="text-field textarea-field" rows={2} value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Street, suburb, landmark or area" required />
            <button type="button" className="location-link" onClick={useMyLocation}><MapPin size={15} /> Share my current location</button>
            {latitude !== null && <span className="field-hint">Device coordinates attached to this request.</span>}
          </label>
          <label className="field-wrap">
            <span className="field-label">Tell us what happened</span>
            <textarea className="text-field textarea-field" rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Describe the issue, vehicle condition and anything the team should know." />
          </label>
          <div className="request-footnote"><CircleAlert size={16} /> Submitting a request does not confirm dispatch or guarantee that a service is included. The team will confirm availability and any applicable costs.</div>
          <PrimaryButton type="submit" loading={busy}>Submit service request <ArrowUpRight size={17} /></PrimaryButton>
        </form>
      )}
    </MemberFrame>
  );
}

export function MembershipPage() {
  const { user } = useAuth();
  const { membership, ready } = useMembership(user?.uid);
  const active = membership?.status === "active";
  const [cancelInfo, setCancelInfo] = useState(false);

  return (
    <MemberFrame title="Your membership" eyebrow="MEMBERSHIP & BILLING" active="membership">
      <Animated>
        <section className="membership-hero-card">
          <div className="membership-card-pattern" />
          <div className="membership-card-top"><span className="card-brand">PANELBEATER<span>+</span></span><span className="member-card-label">MEMBER PASS</span></div>
          <div className="membership-card-center"><span>YOUR STATUS</span><strong>{ready ? (active ? "ACTIVE" : (membership?.status || "NOT ACTIVE").replaceAll("_", " ").toUpperCase()) : "CHECKING…"}</strong></div>
          <div className="membership-card-bottom"><div><small>MEMBER</small><b>{user?.email || "Panelbeater member"}</b></div><span className="card-chip"><ShieldCheck size={20} /></span></div>
        </section>
      </Animated>

      <section className="content-section membership-detail-section">
        <div className="section-heading-row"><div><p className="eyebrow">PLAN DETAILS</p><h2>Monthly membership</h2></div><StatusPill status={membership?.status || (ready ? "not_active" : "checking")} /></div>
        <div className="detail-list panel-card">
          <div><span>Monthly amount</span><strong>{formatMoney(membership?.monthlyAmount ?? monthlyPrice)}</strong></div>
          <div><span>Billing frequency</span><strong>Monthly</strong></div>
          <div><span>Member since</span><strong>{dateLabel(membership?.activatedAt)}</strong></div>
          <div><span>Next billing date</span><strong>{dateLabel(membership?.nextBillingAt)}</strong></div>
          {membership?.lastPaidAt && <div><span>Last payment</span><strong>{dateLabel(membership.lastPaidAt)}</strong></div>}
        </div>
        {!active && (
          <div className="activate-card">
            <div className="activate-card-icon"><CreditCard size={20} /></div>
            <div><h3>Ready to activate?</h3><p>Complete the monthly subscription checkout to enable member service requests.</p><Link to="/join" className="text-link">Continue enrolment <ArrowUpRight size={15} /></Link></div>
          </div>
        )}
      </section>

      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">MEMBER BENEFITS</p><h2>Support at a glance</h2></div></div>
        <div className="benefit-list">
          <div><span><Truck size={19} /></span><div><b>Towing & vehicle recovery</b><small>Subject to your membership terms and service availability.</small></div><CheckCircle2 size={18} /></div>
          <div><span><Wrench size={19} /></span><div><b>Panelbeating support</b><small>Assessment and repair coordination where available.</small></div><CheckCircle2 size={18} /></div>
          <div><span><LifeBuoy size={19} /></span><div><b>Accident assistance</b><small>Submit incident details for the team to review.</small></div><CheckCircle2 size={18} /></div>
        </div>
        <div className="terms-note"><ShieldCheck size={17} /> Actual service inclusions, call-out limits, waiting periods, exclusions and customer contributions are governed by the company's signed membership agreement.</div>
      </section>

      <section className="content-section support-section">
        <div className="support-card">
          <div><p className="eyebrow">NEED A HAND?</p><h3>Talk to the team.</h3><p>For billing changes, cancellation or questions about your membership terms, contact the company directly.</p></div>
          <div className="support-actions">
            {companyPhone && <a href={`tel:${companyPhone}`}><Headphones size={16} /> Call support</a>}
            {companyEmail && <a href={`mailto:${companyEmail}`}><ArrowUpRight size={16} /> Email support</a>}
            {!companyPhone && !companyEmail && <button onClick={() => setCancelInfo((value) => !value)}>Contact details <ArrowUpRight size={16} /></button>}
          </div>
          {cancelInfo && <AlertMessage tone="info">Set VITE_COMPANY_PHONE or VITE_COMPANY_EMAIL in the app configuration to display official support contact details.</AlertMessage>}
        </div>
      </section>
    </MemberFrame>
  );
}

export function ProfilePage() {
  const { user } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [registration, setRegistration] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!db || !user) return;
    getDoc(doc(db, "users", user.uid)).then((snapshot) => {
      if (!snapshot.exists()) return;
      const data = snapshot.data();
      setFirstName(data.firstName || "");
      setLastName(data.lastName || "");
      setPhone(data.phone || "");
      setMake(data.vehicle?.make || "");
      setModel(data.vehicle?.model || "");
      setRegistration(data.vehicle?.registration || "");
    });
  }, [user?.uid]);

  async function save(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!db || !user) return;
    setBusy(true);
    try {
      await setDoc(doc(db, "users", user.uid), {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        email: user.email || "",
        vehicle: { make: make.trim(), model: model.trim(), registration: registration.trim().toUpperCase() },
        updatedAt: serverTimestamp()
      }, { merge: true });
      setSuccess("Your member profile has been updated.");
    } catch {
      setError("We couldn't save your changes. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    if (auth) await signOut(auth);
    window.location.assign("/");
  }

  return (
    <MemberFrame title="Your profile" eyebrow="ACCOUNT & VEHICLE" active="profile">
      <Animated>
        <div className="profile-identity panel-card">
          <div className="profile-avatar">{(firstName || user?.email || "P").slice(0, 1).toUpperCase()}</div>
          <div><h2>{[firstName, lastName].filter(Boolean).join(" ") || "Panelbeater member"}</h2><p>{user?.email}</p><span className="profile-verified"><BadgeCheck size={14} /> Account signed in</span></div>
        </div>
      </Animated>
      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">PERSONAL DETAILS</p><h2>Keep it current.</h2></div></div>
        <form className="member-form panel-card" onSubmit={save}>
          {error && <AlertMessage>{error}</AlertMessage>}
          {success && <AlertMessage tone="success">{success}</AlertMessage>}
          <div className="form-grid">
            <Field label="First name" value={firstName} onChange={setFirstName} placeholder="First name" required />
            <Field label="Last name" value={lastName} onChange={setLastName} placeholder="Last name" required />
          </div>
          <Field label="Mobile number" value={phone} onChange={setPhone} placeholder="Your contact number" type="tel" required />
          <div className="form-divider"><span>REGISTERED VEHICLE</span></div>
          <div className="form-grid">
            <Field label="Make" value={make} onChange={setMake} placeholder="Toyota" required />
            <Field label="Model" value={model} onChange={setModel} placeholder="Corolla" required />
          </div>
          <Field label="Registration number" value={registration} onChange={setRegistration} placeholder="ABC 123 GP" required />
          <PrimaryButton type="submit" loading={busy}>Save changes <Check size={17} /></PrimaryButton>
        </form>
      </section>
      <section className="content-section">
        <button className="logout-button" onClick={logout}><XCircle size={18} /> Sign out of this device</button>
      </section>
    </MemberFrame>
  );
}

export function AdminPage() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [requests, setRequests] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    user.getIdTokenResult().then((token) => setIsAdmin(token.claims.admin === true)).catch(() => setIsAdmin(false));
  }, [user?.uid]);

  useEffect(() => {
    if (!isAdmin || !db) return;
    return onSnapshot(
      query(collection(db, "serviceRequests"), orderBy("createdAt", "desc"), limit(60)),
      (snapshot) => setRequests(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))),
      () => setError("We couldn't load service requests. Check the admin account and Firestore rules.")
    );
  }, [isAdmin]);

  async function changeStatus(id: string, status: string) {
    if (!db) return;
    try {
      await updateDoc(doc(db, "serviceRequests", id), { status, updatedAt: serverTimestamp() });
    } catch {
      setError("Status could not be updated. Confirm your account has admin access.");
    }
  }

  if (isAdmin === null) {
    return <MemberFrame title="Team inbox" eyebrow="OPERATIONS" active="profile"><div className="inline-loading">Checking staff access…</div></MemberFrame>;
  }
  if (!isAdmin) {
    return <MemberFrame title="Team inbox" eyebrow="OPERATIONS" active="profile"><AlertMessage>You do not have staff access to this area.</AlertMessage><Link to="/app" className="text-link">Return to dashboard <ArrowRight size={16} /></Link></MemberFrame>;
  }

  return (
    <MemberFrame title="Service inbox" eyebrow="STAFF OPERATIONS" active="profile">
      <div className="admin-summary"><span><LifeBuoy size={19} /></span><div><b>{requests.length} recent requests</b><small>Review incoming member assistance requests.</small></div></div>
      {error && <AlertMessage>{error}</AlertMessage>}
      <div className="admin-request-list">
        {requests.map((request) => (
          <article className="admin-request-card" key={request.id}>
            <div className="admin-request-top"><span className="eyebrow">{request.serviceType}</span><StatusPill status={request.status || "new"} /></div>
            <h3>{[request.vehicle?.make, request.vehicle?.model].filter(Boolean).join(" ") || "Member vehicle"}</h3>
            <p>{request.vehicle?.registration || "Registration not provided"} · {request.phone || "No contact number"}</p>
            <div className="admin-request-detail"><MapPin size={15} /> {request.location || "No location supplied"}</div>
            {request.notes && <p className="admin-notes">{request.notes}</p>}
            <div className="admin-request-actions">
              <span>{dateLabel(request.createdAt)}</span>
              <select value={request.status || "new"} onChange={(event) => changeStatus(request.id, event.target.value)} aria-label="Update request status">
                <option value="new">New</option>
                <option value="reviewing">Reviewing</option>
                <option value="contacted">Member contacted</option>
                <option value="dispatched">Dispatched</option>
                <option value="completed">Completed</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </article>
        ))}
        {!requests.length && <div className="empty-activity"><span><Clock3 size={20} /></span><div><b>No requests yet</b><p>New member requests will appear here.</p></div></div>}
      </div>
    </MemberFrame>
  );
}
 
export function TermsPage() {
  return (
    <PublicFrame compact>
      <section className="public-section terms-page">
        <p className="eyebrow">MEMBERSHIP AGREEMENT</p>
        <h2>Clear terms.<br /><span>Confident membership.</span></h2>
        <AlertMessage tone="info">This is a launch placeholder, not the company's approved membership agreement. The company must publish its final service terms before accepting subscriptions. Checkout remains disabled until the approved agreement version is configured.</AlertMessage>
        <div className="terms-draft-card">
          <h3>Details the company must confirm</h3>
          <ul>
            <li>Exact towing, recovery, accident and panelbeating services included in the monthly fee.</li>
            <li>Vehicle eligibility, age/condition restrictions and approved service areas.</li>
            <li>Maximum call-outs, distance limits, annual caps and any customer excess or co-payment.</li>
            <li>Waiting periods, pre-existing damage rules, exclusions and emergency response expectations.</li>
            <li>Subscription start date, failed-payment process, cancellation, refunds and complaint channels.</li>
            <li>How customer information and vehicle/location data are collected and used.</li>
          </ul>
          <p>No unlimited towing, repairs, guaranteed dispatch or insurance benefits are promised by this placeholder page.</p>
        </div>
        <Link to="/join" className="primary-button">Back to membership enrolment <ArrowRight size={17} /></Link>
      </section>
    </PublicFrame>
  );
}
