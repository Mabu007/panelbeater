import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useHistory } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  Check,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Download,
  Headphones,
  LifeBuoy,
  MapPin,
  MonitorSmartphone,
  Plus,
  Share2,
  ShieldCheck,
  Smartphone,
  Truck,
  Wrench,
  RotateCcw
} from "lucide-react";
import {
  MemberFrame,
  PublicFrame,
  Field,
  SelectField,
  PrimaryButton,
  AlertMessage,
  StatusPill
} from "./components";
import { membershipPrice } from "./firebase";
import { useAuth, type DemoProfile } from "./auth";

const monthlyPrice = membershipPrice ? Number(membershipPrice) : null;

function formatMoney(value: number | string | null | undefined) {
  if (value === null || value === undefined || value === "" || !Number.isFinite(Number(value))) return "Price to be confirmed";
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0
  }).format(Number(value));
}

function dateLabel(value: Date) {
  return new Intl.DateTimeFormat("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(value);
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

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

function PWAInstallSection() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSHelp, setShowIOSHelp] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const isStandalone = () =>
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;

    setIsInstalled(isStandalone());
    setIsIOS(/iphone|ipad|ipod/i.test(navigator.userAgent.toLowerCase()));

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
      setShowIOSHelp(false);
      setMessage("Ekasi Panelbeaters has been added to your device.");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  async function installApp() {
    setMessage("");
    if (isInstalled) {
      setMessage("Ekasi Panelbeaters is already installed on this device.");
      return;
    }
    if (installPrompt) {
      try {
        await installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        setInstallPrompt(null);
        if (choice.outcome === "accepted") {
          setIsInstalled(true);
          setMessage("Ekasi Panelbeaters is being added to your device.");
        } else {
          setMessage("No problem. You can install Ekasi Panelbeaters whenever you're ready.");
        }
      } catch {
        setMessage("Open your browser menu and choose Install app to add Ekasi Panelbeaters to your device.");
      }
      return;
    }
    if (isIOS) {
      setShowIOSHelp((open) => !open);
      return;
    }
    setMessage("Open your browser menu and choose Install Ekasi Panelbeaters or Add to Home Screen.");
  }

  return (
    <section className="pwa-install-section" id="install-app">
      <div className="pwa-install-copy">
        <p className="brand-eyebrow"><span /> THE EKASI PANELBEATERS APP</p>
        <h2>Your vehicle support.<br /><em>One tap away.</em></h2>
        <p>Bring Ekasi Panelbeaters to your home screen. Install the app experience on your phone, tablet or computer for quick access whenever you need it.</p>
        <div className="pwa-benefit-row">
          <div><Smartphone size={17} /><span>Made for mobile</span></div>
          <div><MonitorSmartphone size={17} /><span>Phone & desktop</span></div>
          <div><Download size={17} /><span>Install from browser</span></div>
        </div>
        <button type="button" className="pwa-install-button" onClick={installApp} aria-expanded={showIOSHelp}>
          {isInstalled ? "Ekasi Panelbeaters is installed" : isIOS ? "Add Ekasi Panelbeaters to iPhone" : "Install Ekasi Panelbeaters"}
          {isInstalled ? <CheckCircle2 size={17} /> : <Download size={17} />}
        </button>
        <p className="pwa-install-caption">No app-store search needed. Add Ekasi Panelbeaters directly from your browser.</p>
        {message && <p className="pwa-install-message" role="status">{message}</p>}
        {showIOSHelp && (
          <div className="pwa-ios-help" role="status">
            <button type="button" className="pwa-help-close" onClick={() => setShowIOSHelp(false)} aria-label="Close installation instructions">×</button>
            <b>Install on iPhone or iPad</b>
            <span><Share2 size={15} /> 1. Tap the Share button in Safari.</span>
            <span><Plus size={15} /> 2. Choose “Add to Home Screen”.</span>
            <span><CheckCircle2 size={15} /> 3. Tap “Add” to finish.</span>
            <small>Use Safari for this installation step.</small>
          </div>
        )}
      </div>
      <div className="pwa-install-art" aria-hidden="true">
        <div className="pwa-install-orbit pwa-install-orbit-one" />
        <div className="pwa-install-orbit pwa-install-orbit-two" />
        <div className="pwa-phone-frame">
          <div className="pwa-phone-top"><span>9:41</span><span>● ● ●</span></div>
          <div className="pwa-phone-screen">
            <img src="https://res.cloudinary.com/dlguuk8lt/image/upload/f_auto,q_auto,w_720,c_fill/v1797407883/Banner_Hero_cjps5y.jpg" alt="" />
            <div className="pwa-phone-overlay">
              <span>EKASI PANELBEATERS APP</span>
              <b>Your vehicle.<br />Our priority.</b>
              <small>Vehicle support, close at hand.</small>
              <span className="pwa-phone-action">OPEN PANELBEATERS <ArrowUpRight size={12} /></span>
            </div>
          </div>
          <div className="pwa-phone-home-indicator" />
        </div>
        <div className="pwa-float-tag"><span><CheckCircle2 size={14} /></span> Ready when you are</div>
      </div>
    </section>
  );
}

export function WelcomePage() {
  return (
    <PublicFrame>
      <section className="brand-hero" id="home">
        <div className="brand-hero-image" role="img" aria-label="Black performance car in a premium automotive studio" />
        <div className="brand-hero-shade" />
        <div className="brand-hero-content">
          <p className="brand-eyebrow"><span /> PREMIUM VEHICLE CARE · MIDWAY, GAUTENG</p>
          <h1>Your vehicle.<br /><em>Our priority.</em></h1>
          <p className="brand-hero-description">Panelbeating, towing and roadside support — brought together in one convenient membership experience.</p>
          <div className="brand-hero-actions">
            <Link to="/join" className="brand-cta">Become a member <ArrowUpRight size={17} /></Link>
            <a href="#services" className="brand-ghost-cta">Explore services <ArrowDownRight size={16} /></a>
          </div>
          <div className="brand-hero-services">
            <div><Truck size={19} /><span>Towing & recovery</span></div>
            <div><Wrench size={19} /><span>Panelbeating</span></div>
            <div><LifeBuoy size={19} /><span>Roadside support</span></div>
            <div><ShieldCheck size={19} /><span>Accident support</span></div>
          </div>
          <div className="brand-hero-contact">
            <a href="tel:+27612587564"><span className="contact-symbol"><Headphones size={15} /></span><span><small>CALL THE TEAM</small><b>061 258 7564</b></span></a>
            <a href="https://www.google.com/maps/search/?api=1&query=162+Industrial+Road%2C+Midway%2C+South+Africa" target="_blank" rel="noreferrer"><span className="contact-symbol"><MapPin size={15} /></span><span><small>VISIT US</small><b>162 Industrial Road, Midway</b><small>Next to Protea Gardens Mall</small></span></a>
          </div>
        </div>
        <div className="brand-hero-caption"><span>EKASI PANELBEATERS</span><span>YOUR VEHICLE. OUR PRIORITY.</span></div>
      </section>

      <section className="brand-service-overview" id="services">
        <div className="brand-section-heading">
          <div><p className="brand-eyebrow"><span /> THE EKASI PANELBEATERS EXPERIENCE</p><h2>Complete vehicle care.<br /><em>One place to start.</em></h2></div>
          <p>Explore vehicle-support services from Ekasi Panelbeaters. Final membership inclusions and availability are confirmed in the approved plan.</p>
        </div>
        <div className="brand-service-grid">
          <article className="brand-service-card"><div className="brand-service-photo photo-towing" role="img" aria-label="Towing and vehicle recovery" /><div className="brand-service-card-copy"><span>01 / RECOVERY</span><h3>Towing & recovery</h3><p>Get help arranging vehicle recovery when your journey is interrupted.</p><Link to="/request">Request support <ArrowUpRight size={14} /></Link></div></article>
          <article className="brand-service-card"><div className="brand-service-photo photo-panelbeating" role="img" aria-label="Professional vehicle panelbeating" /><div className="brand-service-card-copy"><span>02 / BODYWORK</span><h3>Panelbeating</h3><p>Professional bodywork assessment and repair support for vehicle damage.</p><Link to="/request">Explore support <ArrowUpRight size={14} /></Link></div></article>
          <article className="brand-service-card"><div className="brand-service-photo photo-spray" role="img" aria-label="Vehicle spray painting and refinishing" /><div className="brand-service-card-copy"><span>03 / REFINISHING</span><h3>Spray painting</h3><p>Paint refinishing support to help restore your vehicle's finish.</p><Link to="/request">Explore support <ArrowUpRight size={14} /></Link></div></article>
          <article className="brand-service-card"><div className="brand-service-photo photo-roadside" role="img" aria-label="Roadside assistance" /><div className="brand-service-card-copy"><span>04 / ROADSIDE</span><h3>Roadside assistance</h3><p>A clear way to tell the team what happened and where you need help.</p><Link to="/request">Request support <ArrowUpRight size={14} /></Link></div></article>
          <article className="brand-service-card"><div className="brand-service-photo photo-accident" role="img" aria-label="Accident assistance" /><div className="brand-service-card-copy"><span>05 / ACCIDENT</span><h3>Accident support</h3><p>Start an assistance request and share the details with the team.</p><Link to="/request">Explore support <ArrowUpRight size={14} /></Link></div></article>
        </div>
      </section>

      <section className="brand-membership-section" id="membership">
        <div className="membership-art-panel">
          <div className="membership-art-glow" />
          <div className="membership-art-copy"><p className="brand-eyebrow"><span /> MEMBERSHIP, REIMAGINED</p><h2>More than a service.<br /><em>A support system.</em></h2><p>Keep your vehicle information and service requests close, with a member experience designed around convenience.</p><Link to="/join" className="brand-cta">Explore membership <ArrowUpRight size={17} /></Link></div>
          <span className="membership-art-mark">EKASI PANELBEATERS / MEMBER EXPERIENCE</span>
        </div>
        <div className="membership-benefit-panel">
          <div><p className="brand-eyebrow"><span /> MEMBER BENEFITS</p><h3>Designed around<br />the road ahead.</h3></div>
          <div className="membership-benefit-list">
            <div><CheckCircle2 size={17} /><span><b>Your vehicle profile</b><small>Keep your registered vehicle details in one place.</small></span></div>
            <div><CheckCircle2 size={17} /><span><b>Simple service requests</b><small>Share the issue, your location and contact details.</small></span></div>
            <div><CheckCircle2 size={17} /><span><b>Membership overview</b><small>View your plan information and membership status.</small></span></div>
            <div><CheckCircle2 size={17} /><span><b>Team follow-up</b><small>Give the team the information needed to review your request.</small></span></div>
          </div>
          <div className="membership-price-line"><span>Monthly membership</span><strong>{formatMoney(monthlyPrice)}</strong></div>
          <small className="membership-price-note">Price and final membership inclusions to be confirmed before launch.</small>
        </div>
      </section>

      <PWAInstallSection />

      <section className="brand-about-section" id="about">
        <div className="brand-about-image" role="img" aria-label="Premium automotive workshop environment" />
        <div className="brand-about-copy"><p className="brand-eyebrow"><span /> LOCAL KNOW-HOW. VEHICLE-FOCUSED CARE.</p><h2>Professional care.<br /><em>Personal service.</em></h2><p>Ekasi Panelbeaters brings vehicle support and customer service together in one connected experience. Speak to the team to understand the right service and the terms that apply.</p><div className="brand-about-address"><MapPin size={17} /><span><b>162 Industrial Road, Midway</b><small>Next to Protea Gardens Mall, Gauteng</small></span></div><a href="https://www.google.com/maps/search/?api=1&query=162+Industrial+Road%2C+Midway%2C+South+Africa" target="_blank" rel="noreferrer" className="brand-text-link">Get directions <ArrowUpRight size={15} /></a></div>
      </section>

      <section className="brand-contact-section" id="contact">
        <div><p className="brand-eyebrow"><span /> SPEAK TO EKASI PANELBEATERS</p><h2>Let's get you<br /><em>back on the road.</em></h2><p>Contact the team for service enquiries, membership details and availability.</p></div>
        <div className="brand-contact-actions"><a href="tel:+27612587564" className="brand-cta"><Headphones size={17} /> 061 258 7564</a><a href="https://www.google.com/maps/search/?api=1&query=162+Industrial+Road%2C+Midway%2C+South+Africa" target="_blank" rel="noreferrer" className="brand-ghost-cta"><MapPin size={16} /> Visit Ekasi Panelbeaters <ArrowUpRight size={15} /></a></div>
      </section>
      <div className="brand-legal-note">Membership price, service inclusions, waiting periods, exclusions, call-out limits and customer contributions are subject to the company's final approved membership agreement. This interactive preview does not process payments or dispatch assistance.</div>
    </PublicFrame>
  );
}

export function JoinPage() {
  const history = useHistory();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [registration, setRegistration] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!accepted) { setError("Please review the draft membership terms to continue."); return; }
    setSuccess(true);
  }

  return (
    <PublicFrame compact>
      <div className="auth-layout join-layout ekasi-auth-layout">
        <div className="auth-intro ekasi-auth-intro">
          <p className="brand-eyebrow"><span /> EKASI PANELBEATERS MEMBERSHIP</p>
          <h1>Make every<br /><em>journey count.</em></h1>
          <p>Set up your member profile, add your vehicle and explore how the Ekasi Panelbeaters membership experience is designed to work.</p>
          <div className="auth-feature-list"><div><CheckCircle2 size={17} /> A personal member dashboard</div><div><CheckCircle2 size={17} /> Your vehicle details in one place</div><div><CheckCircle2 size={17} /> A simple way to request support</div></div>
          <div className="auth-hero-image" />
          <div className="auth-contact-line"><Headphones size={15} /> Questions? <a href="tel:+27612587564">061 258 7564</a></div>
        </div>
        <div className="auth-card join-card ekasi-auth-card">
          <div className="auth-card-top"><span className="eyebrow">01 — MEMBER DETAILS</span><span className="secure-label"><ShieldCheck size={14} /> PREVIEW</span></div>
          <h2>Create your profile.</h2><p className="auth-subtitle">A few details to prepare your vehicle support profile.</p>
          {success ? (
            <div className="demo-success-panel"><span><CheckCircle2 size={25} /></span><h3>Your preview profile is ready.</h3><p>No real account, subscription or payment has been created. Your details are not saved to a server.</p><PrimaryButton onClick={() => history.push("/app")}>Explore member app <ArrowRight size={17} /></PrimaryButton><button className="demo-reset-link" onClick={() => setSuccess(false)}>Edit details</button></div>
          ) : (
            <form onSubmit={submit} className="form-stack">
              {error && <AlertMessage>{error}</AlertMessage>}
              <div className="form-grid"><Field label="First name" value={firstName} onChange={setFirstName} placeholder="First name" required /><Field label="Last name" value={lastName} onChange={setLastName} placeholder="Last name" required /></div>
              <Field label="Email address" value={email} onChange={setEmail} placeholder="you@example.com" type="email" required />
              <Field label="Mobile number" value={phone} onChange={setPhone} placeholder="e.g. 082 123 4567" type="tel" required />
              <div className="form-divider"><span>YOUR VEHICLE</span></div>
              <div className="form-grid"><Field label="Make" value={vehicleMake} onChange={setVehicleMake} placeholder="Volkswagen" required /><Field label="Model" value={vehicleModel} onChange={setVehicleModel} placeholder="Polo GTI" required /></div>
              <Field label="Registration number" value={registration} onChange={setRegistration} placeholder="e.g. ABC 123 GP" required />
              <label className="check-row"><input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>I have reviewed the <Link to="/terms">draft membership terms</Link> and understand this is a preview.</span></label>
              <PrimaryButton type="submit" disabled={!accepted}>Continue to membership preview <ArrowUpRight size={17} /></PrimaryButton>
              <div className="payment-trust"><ShieldCheck size={15} /> No account or payment is created in this preview.</div>
            </form>
          )}
          <p className="auth-switch">Already a member? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </PublicFrame>
  );
}

export function LoginPage() {
  return (
    <PublicFrame compact>
      <div className="login-layout ekasi-login-layout">
        <div className="auth-intro ekasi-auth-intro">
          <p className="brand-eyebrow"><span /> MEMBER ACCESS</p>
          <h1>Welcome back.<br /><em>Your road starts here.</em></h1>
          <p>Your Ekasi Panelbeaters member space brings your vehicle details, membership information and assistance requests together.</p>
          <div className="auth-hero-image login-hero-image" />
          <div className="auth-contact-line"><Headphones size={15} /> Need help? <a href="tel:+27612587564">061 258 7564</a></div>
        </div>
        <div className="auth-card login-card ekasi-auth-card">
          <div className="auth-card-top"><span className="eyebrow">MEMBER PORTAL</span><span className="secure-label"><ShieldCheck size={14} /> DEMO ACCESS</span></div>
          <h2>Sign in to Ekasi Panelbeaters.</h2><p className="auth-subtitle">Explore the member experience using a sample profile.</p>
          <div className="demo-member-card"><span className="profile-avatar">A</span><div><b>Alex Morgan</b><small>Preview member · Volkswagen Polo GTI</small></div><BadgeCheck size={18} /></div>
          <PrimaryButton onClick={() => window.location.assign("/app")}>Enter member preview <ArrowRight size={17} /></PrimaryButton>
          <p className="payment-trust"><ShieldCheck size={15} /> Real sign-in will be enabled after approval and account setup.</p>
          <p className="auth-switch">New to Ekasi Panelbeaters? <Link to="/join">Explore membership</Link></p>
        </div>
      </div>
    </PublicFrame>
  );
}

export function DashboardPage() {
  const { profile, requests } = useAuth();
  return (
    <MemberFrame title="Your dashboard" eyebrow="EKASI PANELBEATERS">
      <Animated>
        <section className="dashboard-welcome">
          <div>
            <p className="welcome-overline">EKASI PANELBEATERS</p>
            <h2>Welcome back,<br /><span>{profile.firstName}.</span></h2>
          </div>
        </section>
      </Animated>
      <Animated delay={0.08}>
        <section className="membership-status-card membership-live demo-membership-card">
          <div className="status-card-head">
            <span className="status-kicker"><span className="pending-dot" /> MEMBERSHIP OVERVIEW</span>
            <StatusPill status="demo" />
          </div>
          <h3>Your plan at a glance.</h3>
          <p>Review your draft membership details and monthly amount.</p>
          <div className="status-card-meta"><span>Monthly amount</span><strong>{formatMoney(monthlyPrice)}</strong></div>
          <Link to="/membership" className="card-link">View membership <ArrowUpRight size={16} /></Link>
        </section>
      </Animated>

      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">QUICK ACCESS</p><h2>How can we help?</h2></div></div>
        <div className="quick-action-grid">
          <Link to="/request" className="quick-action quick-action-main"><span className="quick-action-icon"><Truck size={22} /></span><span><b>Request assistance</b><small>Towing, roadside and repairs</small></span><ChevronRightIcon /></Link>
          <Link to="/membership" className="quick-action"><span className="quick-action-icon"><CreditCard size={21} /></span><span><b>Membership</b><small>Plan and membership details</small></span><ChevronRightIcon /></Link>
          <Link to="/profile" className="quick-action"><span className="quick-action-icon"><CarFront size={21} /></span><span><b>My vehicle</b><small>Vehicle and contact details</small></span><ChevronRightIcon /></Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Service requests</h2></div><Link to="/request" className="small-text-link">New request <ArrowUpRight size={14} /></Link></div>
        {requests.length ? (
          <div className="activity-list">
            {requests.slice(0, 4).map((request) => (
              <div className="activity-row" key={request.id}>
                <span className="activity-icon"><Wrench size={18} /></span>
                <div className="activity-copy"><b>{request.serviceType}</b><small>{request.location}</small></div>
                <StatusPill status={request.status} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-activity"><span><CalendarDays size={20} /></span><div><b>No requests yet</b><p>Your submitted requests will appear here.</p></div></div>
        )}
      </section>
      <div className="preview-disclaimer"><CircleAlert size={14} /> Preview data only · Requests are not sent to a dispatcher.</div>
    </MemberFrame>
  );
}

function ChevronRightIcon() {
  return <ArrowRight size={17} />;
}

const serviceOptions = [
  { value: "Towing / vehicle recovery", label: "Towing & vehicle recovery" },
  { value: "Roadside assistance", label: "Roadside assistance" },
  { value: "Panelbeating assessment", label: "Panelbeating assessment" },
  { value: "Spray painting", label: "Spray painting & refinishing" },
  { value: "Accident assistance", label: "Accident assistance" },
  { value: "Vehicle care", label: "Vehicle care & maintenance" },
  { value: "Other vehicle support", label: "Other vehicle support" }
];

export function RequestPage() {
  const { profile, addRequest } = useAuth();
  const [serviceType, setServiceType] = useState(serviceOptions[0].value);
  const [phone, setPhone] = useState(profile.phone);
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function useMyLocation() {
    setLocation("Johannesburg, Gauteng (demo location)");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!location.trim()) {
      setError("Add your vehicle's location to continue.");
      return;
    }
    addRequest({
      serviceType,
      phone: phone.trim(),
      location: location.trim(),
      notes: notes.trim(),
      vehicle: profile.vehicle
    });
    setSuccess("Saved in this preview. No assistance has been dispatched.");
    setNotes("");
  }

  return (
    <MemberFrame title="Request assistance" eyebrow="ROADSIDE SUPPORT" active="request">
      <Animated>
        <section className="request-intro-card">
          <div className="request-intro-top">
            <span className="request-context">ASSISTANCE REQUEST</span>
            <span className="preview-mini-pill">PREVIEW</span>
          </div>
          <div className="request-intro-main">
            <div className="request-intro-icon"><LifeBuoy size={23} strokeWidth={1.7} /></div>
            <div>
              <h2>Need help on the road?</h2>
              <p>Tell us where you are and what support you need.</p>
            </div>
          </div>
          <a className="request-start-link" href="#request-form">Start request <ArrowDownRight size={15} /></a>
        </section>
      </Animated>

      <div className="request-preview-note"><CircleAlert size={14} /> Preview only · Your request stays in this demo session.</div>

      <form id="request-form" className="member-form request-form" onSubmit={submit}>
        {error && <AlertMessage>{error}</AlertMessage>}
        {success && <AlertMessage tone="success">{success}</AlertMessage>}

        <section className="request-section">
          <div className="request-section-heading">
            <span className="request-section-number">01</span>
            <div><b>Assistance needed</b><small>Choose the service that best fits.</small></div>
          </div>
          <SelectField label="Type of assistance" value={serviceType} onChange={setServiceType} options={serviceOptions} />
        </section>

        <section className="request-section">
          <div className="request-section-heading">
            <span className="request-section-number">02</span>
            <div><b>Vehicle and contact</b><small>We have filled in your saved details.</small></div>
          </div>
          <div className="vehicle-summary">
            <span className="vehicle-summary-icon"><CarFront size={20} strokeWidth={1.7} /></span>
            <div>
              <small>SELECTED VEHICLE</small>
              <b>{profile.vehicle.make} {profile.vehicle.model}</b>
              <span>{profile.vehicle.registration}</span>
            </div>
            <Link to="/profile" className="vehicle-edit-link">Change <ArrowRight size={14} /></Link>
          </div>
          <Field label="Contact number" value={phone} onChange={setPhone} type="tel" placeholder="Best number to reach you" required />
        </section>

        <section className="request-section request-section-last">
          <div className="request-section-heading">
            <span className="request-section-number">03</span>
            <div><b>Location and details</b><small>Help us understand where the vehicle is.</small></div>
          </div>
          <label className="field-wrap">
            <span className="field-label">Vehicle location <span className="required-label">Required</span></span>
            <textarea className="text-field textarea-field" rows={2} value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Street, suburb, landmark or area" required />
            <button type="button" className="location-link" onClick={useMyLocation}><MapPin size={14} /> Use demo location</button>
          </label>
          <label className="field-wrap">
            <span className="field-label">Additional details <span className="optional-label">Optional</span></span>
            <textarea className="text-field textarea-field" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Describe the issue or anything the team should know." />
          </label>
        </section>

        <div className="request-footnote"><ShieldCheck size={15} /> In the live service, the team would confirm availability and next steps.</div>
        <PrimaryButton type="submit">Save demo request <ArrowUpRight size={17} /></PrimaryButton>
      </form>
    </MemberFrame>
  );
}

export function MembershipPage() {
  return (
    <MemberFrame title="Your membership" eyebrow="EKASI PANELBEATERS MEMBER PASS" active="membership">
      <Animated>
        <section className="membership-hero-card ekasi-member-pass">
          <div className="membership-card-pattern" />
          <div className="membership-card-top"><span className="card-brand">EKASI PANELBEATERS<span> / MEMBER SERVICES</span></span><span className="member-card-label">MEMBER PREVIEW</span></div>
          <div className="membership-card-center"><span>VEHICLE SUPPORT MEMBERSHIP</span><strong>YOUR VEHICLE. OUR PRIORITY.</strong></div>
          <div className="membership-card-bottom"><div><small>MONTHLY MEMBERSHIP</small><b>{formatMoney(monthlyPrice)}</b></div><span className="card-chip"><ShieldCheck size={20} /></span></div>
        </section>
      </Animated>
      <div className="request-preview-note"><CircleAlert size={14} /> Preview only · No subscription or payment is active.</div>
      <section className="content-section membership-detail-section">
        <div className="section-heading-row"><div><p className="eyebrow">MEMBERSHIP OVERVIEW</p><h2>One connected experience.</h2></div><StatusPill status="demo" /></div>
        <div className="detail-list panel-card"><div><span>Monthly amount</span><strong>{formatMoney(monthlyPrice)}</strong></div><div><span>Billing frequency</span><strong>Monthly</strong></div><div><span>Payment method</span><strong>To be configured</strong></div><div><span>Activation</span><strong>After approval</strong></div></div>
      </section>
      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">SERVICE CATEGORIES</p><h2>Support at a glance.</h2></div></div>
        <div className="benefit-list">
          <div><span><Truck size={19} /></span><div><b>Towing & vehicle recovery</b><small>Availability, distance and call-out terms to be confirmed.</small></div><ArrowUpRight size={17} /></div>
          <div><span><Wrench size={19} /></span><div><b>Panelbeating & spray painting</b><small>Assessment, repair and refinishing terms to be confirmed.</small></div><ArrowUpRight size={17} /></div>
          <div><span><LifeBuoy size={19} /></span><div><b>Roadside & accident support</b><small>Eligibility and assistance process to be confirmed.</small></div><ArrowUpRight size={17} /></div>
          <div><span><CarFront size={19} /></span><div><b>Vehicle care</b><small>Available services and member benefits to be confirmed.</small></div><ArrowUpRight size={17} /></div>
        </div>
        <div className="terms-note"><ShieldCheck size={17} /> The company will confirm final inclusions, waiting periods, exclusions, call-out limits and customer contributions before subscriptions are enabled.</div>
      </section>
      <section className="content-section">
        <div className="support-card"><div><p className="eyebrow">SPEAK TO EKASI PANELBEATERS</p><h3>Need more information?</h3><p>Contact the team for membership details and service availability.</p></div><div className="support-actions"><a href="tel:+27612587564"><Headphones size={16} /> 061 258 7564</a></div></div>
      </section>
    </MemberFrame>
  );
}

export function ProfilePage() {
  const { profile, updateProfile, resetDemo } = useAuth();
  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [phone, setPhone] = useState(profile.phone);
  const [make, setMake] = useState(profile.vehicle.make);
  const [model, setModel] = useState(profile.vehicle.model);
  const [registration, setRegistration] = useState(profile.vehicle.registration);
  const [success, setSuccess] = useState("");

  function save(event: FormEvent) {
    event.preventDefault();
    const updated: DemoProfile = {
      ...profile,
      firstName,
      lastName,
      phone,
      vehicle: { make, model, registration: registration.toUpperCase() }
    };
    updateProfile(updated);
    setSuccess("Sample profile updated for this preview session. Changes are not saved to a real account.");
  }

  return (
    <MemberFrame title="Your profile" eyebrow="ACCOUNT & VEHICLE" active="profile">
      <Animated>
        <div className="profile-identity panel-card">
          <div className="profile-avatar">{firstName.slice(0, 1).toUpperCase()}</div>
          <div><h2>{firstName} {lastName}</h2><p>{profile.email}</p><span className="profile-verified"><BadgeCheck size={14} /> Sample member profile</span></div>
        </div>
      </Animated>
      <section className="content-section">
        <div className="section-heading-row"><div><p className="eyebrow">PERSONAL DETAILS</p><h2>Keep it current.</h2></div></div>
        <form className="member-form panel-card" onSubmit={save}>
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
          <PrimaryButton type="submit">Update preview profile <Check size={17} /></PrimaryButton>
        </form>
      </section>
      <section className="content-section">
        <div className="support-card preview-tools">
          <div><p className="eyebrow">COMPANY PREVIEW</p><h3>Explore the team workspace.</h3><p>See how incoming member requests could be reviewed by the operations team.</p></div>
          <Link to="/admin" className="preview-tool-link">Open team inbox <ArrowUpRight size={16} /></Link>
        </div>
        <button className="logout-button" onClick={resetDemo}><RotateCcw size={17} /> Reset sample data</button>
        <Link to="/" className="demo-reset-link">Return to public landing page</Link>
      </section>
    </MemberFrame>
  );
}

export function AdminPage() {
  const { requests, updateRequest } = useAuth();
  return (
    <MemberFrame title="Service inbox" eyebrow="STAFF OPERATIONS · PREVIEW" active="profile">
      <div className="admin-summary"><span><LifeBuoy size={19} /></span><div><b>{requests.length} sample requests</b><small>Explore the proposed operations workflow.</small></div></div>
      <AlertMessage tone="info">Staff inbox preview only. Status changes remain in this browser session and no customers or contractors are contacted.</AlertMessage>
      <div className="admin-request-list">
        {requests.map((request) => (
          <article className="admin-request-card" key={request.id}>
            <div className="admin-request-top"><span className="eyebrow">{request.serviceType}</span><StatusPill status={request.status} /></div>
            <h3>{request.vehicle.make} {request.vehicle.model}</h3>
            <p>{request.vehicle.registration} · {request.phone}</p>
            <div className="admin-request-detail"><MapPin size={15} /> {request.location}</div>
            {request.notes && <p className="admin-notes">{request.notes}</p>}
            <div className="admin-request-actions">
              <span>{dateLabel(request.createdAt)}</span>
              <select value={request.status} onChange={(event) => updateRequest(request.id, event.target.value)} aria-label="Update sample request status">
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
      </div>
      <Link to="/app" className="text-link">Back to member dashboard <ArrowRight size={16} /></Link>
    </MemberFrame>
  );
}

export function TermsPage() {
  return (
    <PublicFrame compact>
      <section className="public-section terms-page">
        <p className="eyebrow">MEMBERSHIP AGREEMENT</p>
        <h2>Clear terms.<br /><span>Confident membership.</span></h2>
        <AlertMessage tone="info">Draft preview only. The company must approve and publish its actual membership agreement before subscriptions are enabled.</AlertMessage>
        <div className="terms-draft-card">
          <h3>Details to confirm before launch</h3>
          <ul>
            <li>Exact towing, recovery, accident and panelbeating services included.</li>
            <li>Vehicle eligibility and approved service areas.</li>
            <li>Maximum call-outs, distance limits, annual caps and customer excess.</li>
            <li>Waiting periods, pre-existing damage rules and exclusions.</li>
            <li>Subscription, failed-payment, cancellation, refund and complaint processes.</li>
            <li>Customer information and vehicle/location data handling.</li>
          </ul>
          <p>No unlimited towing, repairs, guaranteed dispatch or insurance benefits are promised in this preview.</p>
        </div>
        <Link to="/join" className="primary-button">Back to membership enrolment <ArrowRight size={17} /></Link>
      </section>
    </PublicFrame>
  );
}
