import React from "react";
import { COMPANY } from "../legalContent";

export default function ContactDetails({ showAddress = false }) {
  return (
    <div className="contact-box">
      <div className="contact-box__row">
        <span className="contact-box__label">Company</span>
        <span className="contact-box__value">{COMPANY.name}</span>
      </div>
      <div className="contact-box__row">
        <span className="contact-box__label">Email</span>
        <span className="contact-box__value">
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </span>
      </div>
      <div className="contact-box__row">
        <span className="contact-box__label">Contact No</span>
        <span className="contact-box__value">
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a>
        </span>
      </div>
      {showAddress && (
        <div className="contact-box__row">
          <span className="contact-box__label">Address</span>
          <span className="contact-box__value">{COMPANY.address}</span>
        </div>
      )}
    </div>
  );
}
