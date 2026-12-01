"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { PackageItem } from "@/components/modals/packageDetails/PackageDetails";
import "./PackageCard.css";

export interface PackageCardProps {
  packages: PackageItem[];
  originCity: string;
  onViewDetails: (pkg: PackageItem) => void;
  onBookNow?: (pkg: PackageItem) => void;
  onResetFilters: () => void;
}

export default function PackageCard({
  packages,
  originCity,
  onViewDetails,
  onBookNow,
  onResetFilters,
}: PackageCardProps) {
  const router = useRouter();

  const handleBookNowClick = (pkg: PackageItem) => {
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem(
          "skyroute_package_booking",
          JSON.stringify({
            packageData: pkg,
            originCity,
          })
        );
      } catch (err) {
        console.error("Failed saving package booking details to sessionStorage", err);
      }
    }

    if (onBookNow) {
      onBookNow(pkg);
      return;
    }

    const q = new URLSearchParams({
      type: "package",
      packageId: pkg.id,
      origin: originCity,
    });
    router.push(`/bookingDetails?${q.toString()}`);
  };
  return (
    <section className="pkg-card-section" aria-label="Featured Tour Packages">
      <div className="pkg-card-container">
        {/* Results Header */}
      <div className="pkg-results-header">
        <h2 className="pkg-results-title">
          Featured Tour Packages
          <span className="pkg-results-count">({packages.length} available)</span>
        </h2>
        <span className="pkg-origin-note">
          Departing from <strong>{originCity}</strong> with verified flights &amp; transfers included
        </span>
      </div>

      {/* Packages Grid */}
      <div className="pkg-grid">
        {packages.map((pkg) => (
          <article key={pkg.id} className="pkg-card">
            {/* Image Frame */}
            <div className="pkg-card-img-wrap">
              <Image
                src={pkg.image}
                alt={pkg.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="pkg-card-img"
              />
              {pkg.badge && (
                <span className={`pkg-card-badge ${pkg.badgeType || "bestseller"}`}>
                  {pkg.badge}
                </span>
              )}
              <div className="pkg-duration-pill">
                <span>⏱️ {pkg.duration}</span>
              </div>
            </div>

            {/* Card Body */}
            <div className="pkg-card-body">
              {/* Location & Rating */}
              <div className="pkg-card-top-row">
                <span className="pkg-card-loc">
                  📍 {pkg.destination}, {pkg.stateOrCountry}
                </span>
                <div className="pkg-rating-box">
                  <span className="pkg-star">★</span>
                  <strong>{pkg.rating}</strong>
                  <span className="pkg-reviews-sub">({pkg.reviewsCount})</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="pkg-card-title">{pkg.title}</h3>

              {/* Inclusions Badges Strip */}
              <div className="pkg-inclusions-strip">
                <span className="pkg-inc-tag" title="Flights Included">✈️ Flights</span>
                <span className="pkg-inc-tag" title="Hotels Included">🏨 Hotels</span>
                <span className="pkg-inc-tag" title="Meals Included">🍽️ Meals</span>
                <span className="pkg-inc-tag" title="Transfers Included">🚗 Transfers</span>
                <span className="pkg-inc-tag" title="Sightseeing Included">🎟️ Sightseeing</span>
              </div>

              {/* Highlights List */}
              <ul className="pkg-highlights-list">
                {pkg.highlights.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="pkg-highlight-item">
                    <span className="pkg-check-icon">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pkg-card-divider" />

              {/* Pricing & Actions */}
              <div className="pkg-card-bottom-row">
                <div className="pkg-price-col">
                  <span className="pkg-original-price">₹{pkg.originalPrice.toLocaleString()}</span>
                  <div className="pkg-current-price-row">
                    <strong className="pkg-price-val">₹{pkg.price.toLocaleString()}</strong>
                    <span className="pkg-price-unit">/ person</span>
                  </div>
                  <span className="pkg-tax-note">Inclusive of flights &amp; stay</span>
                </div>

                <div className="pkg-actions-col">
                  <button
                    type="button"
                    onClick={() => onViewDetails(pkg)}
                    className="pkg-view-btn"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBookNowClick(pkg)}
                    className="pkg-book-btn"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Empty State */}
      {packages.length === 0 && (
        <div className="pkg-empty-state">
          <span className="pkg-empty-icon">🔍</span>
          <h3>No Packages Found Matching Your Filter</h3>
          <p>Try clearing your destination search or select &quot;All Packages&quot; to see available options.</p>
          <button
            type="button"
            onClick={onResetFilters}
            className="pkg-reset-btn"
          >
            Reset Filters
          </button>
        </div>
      )}
      </div>
    </section>
  );
}
