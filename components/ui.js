"use client";
import Link from "next/link";
import { FiInbox, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export const Logo = ({ light = false }) => (
  <span className="flex items-center gap-2 font-extrabold text-xl tracking-tight">
    <span className="grid place-items-center size-9 rounded-xl bg-primary text-primary-content text-lg">B</span>
    <span className={light ? "text-white" : "text-secondary"}>
      Bechedaw<span className="text-accent">.com</span>
    </span>
  </span>
);

export const Spinner = ({ className = "py-24" }) => (
  <div className={`flex justify-center ${className}`}>
    <span className="loading loading-spinner loading-lg text-primary" />
  </div>
);

export const SectionHeading = ({ eyebrow, title, sub, center = true }) => (
  <div className={`mb-10 ${center ? "text-center mx-auto" : ""} max-w-2xl`}>
    {eyebrow && <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">{eyebrow}</p>}
    <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">{title}</h2>
    {sub && <p className="mt-3 text-base-content/70">{sub}</p>}
  </div>
);

export const PageTitle = ({ title, sub, action }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
    <div>
      <h1 className="text-2xl font-extrabold text-secondary">{title}</h1>
      {sub && <p className="text-sm text-base-content/60">{sub}</p>}
    </div>
    {action}
  </div>
);

export const Empty = ({ title = "Nothing here yet", sub, href, cta }) => (
  <div className="flex flex-col items-center text-center py-16 px-4 bg-base-100 rounded-box border border-base-300">
    <FiInbox className="size-10 text-base-content/30 mb-3" />
    <h3 className="font-bold text-lg">{title}</h3>
    {sub && <p className="text-sm text-base-content/60 mt-1 max-w-sm">{sub}</p>}
    {href && (
      <Link href={href} className="btn btn-primary btn-sm mt-4">
        {cta}
      </Link>
    )}
  </div>
);

export const ErrorBox = ({ message, onRetry }) => (
  <div role="alert" className="alert alert-error alert-soft">
    <span>{message || "Something went wrong."}</span>
    {onRetry && (
      <button className="btn btn-sm" onClick={onRetry}>
        Retry
      </button>
    )}
  </div>
);

const COLORS = {
  pending: "badge-warning", approved: "badge-success", active: "badge-success", rejected: "badge-error", sold: "badge-neutral",
  confirmed: "badge-info", shipped: "badge-info", delivered: "badge-success", cancelled: "badge-error", refunded: "badge-error",
  paid: "badge-success", unpaid: "badge-warning", failed: "badge-error", admin: "badge-neutral", seller: "badge-primary", user: "badge-ghost",
};
export const StatusBadge = ({ value }) => (
  <span className={`badge badge-soft capitalize whitespace-nowrap ${COLORS[value] || "badge-ghost"}`}>{value || "-"}</span>
);

export const Pagination = ({ page, pages, onChange }) =>
  pages > 1 ? (
    <div className="join flex justify-center mt-8">
      <button className="join-item btn btn-sm" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <FiChevronLeft />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button key={p} className={`join-item btn btn-sm ${p === page ? "btn-primary" : ""}`} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}
      <button className="join-item btn btn-sm" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page">
        <FiChevronRight />
      </button>
    </div>
  ) : null;

export const CardSkeleton = () => (
  <div className="bg-base-100 rounded-box border border-base-300 overflow-hidden">
    <div className="skeleton aspect-[4/3] rounded-none" />
    <div className="p-4 space-y-3">
      <div className="skeleton h-4 w-1/3" />
      <div className="skeleton h-5 w-4/5" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-9 w-full" />
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="bg-base-100 rounded-box border border-base-300 p-4 space-y-3">
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} className="skeleton h-10 w-full" />
    ))}
  </div>
);

// Responsive table: horizontal scroll on small screens
export const DataTable = ({ columns, rows, empty }) =>
  rows?.length ? (
    <div className="overflow-x-auto bg-base-100 rounded-box border border-base-300">
      <table className="table">
        <thead>
          <tr className="text-xs uppercase text-base-content/60">
            {columns.map((c) => (
              <th key={c.h}>{c.h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row._id || i} className="hover:bg-base-200/60">
              {columns.map((c) => (
                <td key={c.h}>{c.c(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    empty || <Empty />
  );

const TONES = { primary: "bg-primary/10 text-primary", accent: "bg-accent/20 text-accent-content", info: "bg-info/10 text-info", error: "bg-error/10 text-error", success: "bg-success/10 text-success" };
export const StatCard = ({ label, value, icon: Icon, tone = "primary" }) => (
  <div className="bg-base-100 rounded-box border border-base-300 p-5 flex items-center gap-4">
    <div className={`grid place-items-center size-12 rounded-xl ${TONES[tone]}`}>{Icon && <Icon className="size-6" />}</div>
    <div>
      <p className="text-sm text-base-content/60">{label}</p>
      <p className="text-2xl font-extrabold text-secondary">{value}</p>
    </div>
  </div>
);
