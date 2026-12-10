export const COMPANY = {
  name: "Alphamovil Digital Solutions LLP",
  email: "bd@alphamovil.com",
  phone: "+91 9667687077",
  address: "B-123, SUNCITY, SECTOR-54, Gurgaon, Haryana, 122011",
};

export const ABOUT = {
  eyebrow: "About Us",
  title: "Simplifying Digital Security, Privacy & Connectivity",
  intro: [
    "Welcome to Bypass365, your destination for smarter digital utility solutions.",
    "At Bypass365, we believe that technology should make everyday digital experiences safer, simpler and more convenient. Our goal is to provide accessible, subscription-based digital solutions that help individuals enhance their online privacy, protect their devices and improve their internet connectivity.",
    "We bring together essential digital utility services through one platform, offering practical technology solutions designed to meet the evolving needs of today's connected world.",
  ],
  offerings: [
    {
      icon: "🔒",
      title: "VPN – Privacy Without Compromise",
      body: "Our VPN subscription service is designed to provide a more secure and private internet browsing experience. It helps users protect their online connections and maintain greater privacy while accessing the internet.",
    },
    {
      icon: "🛡️",
      title: "Antivirus – Protection for Your Digital Devices",
      body: "Our Antivirus solution provides security features for supported Windows and Mac devices. With features such as real-time protection, malware detection, scheduled scanning and multi-device management, we aim to help users maintain a safer digital environment.",
    },
    {
      icon: "📶",
      title: "Wi-Fi Extender – Better Connectivity, Greater Convenience",
      body: "Our Wi-Fi Extender solution enables supported Windows laptops and Android devices to extend or share an existing internet connection. With device management and connectivity monitoring features, users can conveniently manage connected devices through a dedicated dashboard.",
    },
  ],
  mission:
    "Our mission is to make essential digital utility solutions accessible and convenient through reliable, user-friendly subscription services. We aim to simplify the way people manage their digital security, online privacy and internet connectivity by bringing useful technology solutions together under one platform.",
  commitments: [
    ["Digital Security", "Providing tools designed to help protect devices and digital environments."],
    ["Online Privacy", "Supporting safer and more private internet experiences."],
    ["Better Connectivity", "Making internet sharing and connectivity management more convenient."],
    ["User Convenience", "Offering accessible subscription plans and straightforward service activation."],
    ["Continuous Improvement", "Enhancing our services to meet changing technology requirements and user expectations."],
  ],
  closingTitle: "Experience a Smarter Digital Lifestyle",
  closing:
    "Whether you are looking for additional online privacy, device security or better connectivity, Bypass365 brings together practical digital solutions to support your everyday technology needs.",
  tagline: "Bypass365 – Your Digital World, Simplified.",
};

/*
 * Each section: { heading, blocks } where a block is either a string (paragraph),
 * { list: [...] }, or { sub: "A. Heading", blocks: [...] }.
 */
export const TERMS = {
  eyebrow: "Legal",
  title: "Terms and Conditions",
  sections: [
    {
      heading: "1. Introduction",
      blocks: [
        `Welcome to Bypass365 ("Website", "Platform", "we", "our" or "us"), operated by ${COMPANY.name}.`,
        "Bypass365 provides subscription-based digital utility services designed to enhance online security, privacy and internet connectivity.",
        "By accessing our website, registering an account, purchasing a subscription or using any of our services, you agree to these Terms and Conditions. Please read them carefully before proceeding.",
        "If you do not agree with these terms, please discontinue using our website and services.",
      ],
    },
    {
      heading: "2. Our Services",
      blocks: [
        "Bypass365 currently provides the following subscription-based digital services:",
        {
          sub: "A. VPN Service",
          blocks: [
            "Our VPN service is designed to provide users with a more private and secure internet connection by routing internet traffic through supported VPN infrastructure. The service may help protect data during internet usage and provide additional privacy when accessing online networks.",
          ],
        },
        {
          sub: "B. Antivirus Service",
          blocks: [
            "Our Antivirus service provides software-based protection for supported Windows and Mac devices. Its features may include:",
            {
              list: [
                "Real-time security monitoring.",
                "Malware and threat detection.",
                "Scheduled system scans.",
                "Detection and protection against potentially harmful files.",
                "Multi-device management, depending on the selected subscription plan.",
              ],
            },
            "The availability of specific features depends on the subscription purchased and device compatibility.",
          ],
        },
        {
          sub: "C. Wi-Fi Extender Service",
          blocks: [
            "Our Wi-Fi Extender service enables supported Windows laptops and Android devices to function as Wi-Fi hotspots or network-extending devices. The service may include:",
            {
              list: [
                "Extending an existing internet connection.",
                "Connecting multiple devices through the extended network.",
                "Device management through a user dashboard.",
                "Viewing connected-device information, including device name, type, IP address, MAC address, vendor, signal strength and data usage, where supported.",
                "Subscription-based activation and licence management.",
              ],
            },
            "The number of supported connections and technical availability may depend on the device, operating system and subscription plan.",
          ],
        },
      ],
    },
    {
      heading: "3. Eligibility and Account Registration",
      blocks: [
        {
          list: [
            "Users must provide accurate and complete information during registration.",
            "You are responsible for maintaining the confidentiality of your account credentials.",
            "You must not share, misuse, resell or transfer your account without our prior written permission.",
            "You must notify us promptly if you suspect unauthorised access to your account.",
            "We reserve the right to restrict access where fraudulent activity, misuse or violations of these terms are identified.",
          ],
        },
      ],
    },
    {
      heading: "4. Subscription and Payments",
      blocks: [
        {
          list: [
            "Our services are offered through paid subscription plans displayed on the website.",
            "Applicable subscription charges, duration and features will be communicated before payment.",
            "A subscription becomes active after successful payment and confirmation.",
            "Users are responsible for ensuring that their payment information is accurate.",
            "Payments are processed through authorised third-party payment service providers.",
            "We do not store complete debit or credit card details on our servers unless expressly stated.",
          ],
        },
        "Where recurring billing or automatic renewal is offered, the applicable renewal amount, billing frequency and authorisation requirements will be disclosed during checkout.",
      ],
    },
    {
      heading: "5. Subscription Activation and Licence Usage",
      blocks: [
        {
          list: [
            "Access to subscription services is provided after successful payment and activation.",
            "Certain services may require downloading, installing or activating software on a supported device.",
            "Software licences may be linked to a specific device or machine.",
            "Users must comply with the applicable installation and activation instructions.",
            "A licence may not be transferable between devices unless the relevant service permits it.",
            "Free trials, where offered, are subject to the conditions displayed at the time of registration.",
          ],
        },
        "We reserve the right to suspend or deactivate licences where unauthorised sharing, duplication or misuse is identified.",
      ],
    },
    {
      heading: "6. Acceptable Use",
      blocks: [
        "Users agree not to:",
        {
          list: [
            "Use our services for illegal activities.",
            "Attempt unauthorised access to systems, networks or accounts.",
            "Distribute malware, viruses or harmful software.",
            "Interfere with the operation or security of our platform.",
            "Reverse engineer, modify, copy or redistribute our software without authorisation.",
            "Use our VPN service to facilitate unlawful activities.",
            "Attempt to bypass licensing, subscription or security restrictions.",
          ],
        },
        "Any violation may result in suspension or termination of access.",
      ],
    },
    {
      heading: "7. Service Availability and Limitations",
      blocks: [
        "We aim to maintain reliable access to our services. However, uninterrupted availability cannot be guaranteed.",
        "Services may occasionally be unavailable due to:",
        {
          list: [
            "Scheduled maintenance.",
            "Software updates.",
            "Internet connectivity issues.",
            "Device or operating system incompatibility.",
            "Third-party infrastructure or service interruptions.",
            "Circumstances beyond our reasonable control.",
          ],
        },
        "We shall not be responsible for interruptions caused by external networks, unsupported devices or third-party service providers.",
      ],
    },
    {
      heading: "8. User Responsibilities",
      blocks: [
        "Users are responsible for:",
        {
          list: [
            "Using compatible devices and operating systems.",
            "Maintaining updated device software.",
            "Securing their account credentials.",
            "Following installation and configuration instructions.",
            "Maintaining a stable internet connection.",
            "Ensuring that their use of our services complies with applicable laws.",
          ],
        },
      ],
    },
    {
      heading: "9. Intellectual Property",
      blocks: [
        "All website content, software, logos, graphics, designs, trademarks and other materials associated with Bypass365 are protected by applicable intellectual property laws.",
        "Users may not reproduce, distribute, modify, commercially exploit or otherwise use our intellectual property without prior written permission.",
      ],
    },
    {
      heading: "10. Suspension and Termination",
      blocks: [
        "We reserve the right to suspend or terminate access to our services if:",
        {
          list: [
            "These Terms and Conditions are violated.",
            "Fraudulent payment activity is detected.",
            "An account is involved in unauthorised use.",
            "A user attempts to compromise the security of our systems.",
            "Continued service provision is restricted by applicable law.",
          ],
        },
        "Where reasonably possible, users will be notified of such action.",
      ],
    },
    {
      heading: "11. Third-Party Services",
      blocks: [
        "Our platform may rely on third-party providers for payment processing, software infrastructure, hosting, connectivity and other technical services.",
        "We are not responsible for the independent policies, availability or actions of such third parties.",
      ],
    },
    {
      heading: "12. Limitation of Liability",
      blocks: [
        "To the maximum extent permitted by applicable law, Bypass365 shall not be liable for indirect, incidental or consequential losses arising from the use or inability to use our services.",
        "Our services are provided to support digital security, privacy and connectivity. No service can guarantee complete protection against every cyber threat, malware attack, data breach or unauthorised access.",
        "Nothing in these terms excludes liability that cannot legally be excluded under applicable law.",
      ],
    },
    {
      heading: "13. Changes to These Terms",
      blocks: [
        "We may update these Terms and Conditions from time to time to reflect changes in our services, business operations or legal requirements.",
        "Updated terms will be published on this website with a revised effective date.",
      ],
    },
    {
      heading: "14. Governing Law and Jurisdiction",
      blocks: [
        "These Terms and Conditions shall be governed by the laws of India, subject to applicable mandatory consumer protection laws.",
      ],
    },
  ],
};

export const PRIVACY = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  sections: [
    {
      heading: "1. Introduction",
      blocks: [
        "At Bypass365, we value your privacy and are committed to protecting the personal information of our users.",
        "This Privacy Policy explains how we collect, use, store, process and protect information when you visit our website, register an account, purchase a subscription or use our digital services.",
        "By using our website and services, you acknowledge the practices described in this Privacy Policy.",
      ],
    },
    {
      heading: "2. Information We Collect",
      blocks: [
        "Depending on how you interact with our website and services, we may collect the following categories of information:",
        {
          sub: "A. Personal Information",
          blocks: [
            {
              list: [
                "Name.",
                "Email address.",
                "Mobile number.",
                "Account registration details.",
                "Billing and transaction information.",
                "Other information voluntarily provided by users.",
              ],
            },
          ],
        },
        {
          sub: "B. Payment Information",
          blocks: [
            "When you purchase a subscription, payment information is processed through authorised third-party payment gateways.",
            "We may receive transaction-related details such as:",
            {
              list: [
                "Payment status.",
                "Transaction reference number.",
                "Payment date and amount.",
                "Subscription and billing information.",
              ],
            },
            "Complete card or banking credentials are generally handled by the authorised payment service provider rather than stored directly by us.",
          ],
        },
        {
          sub: "C. Technical and Device Information",
          blocks: [
            "We may collect certain technical information, including:",
            {
              list: [
                "Device type and operating system.",
                "Browser information.",
                "IP address.",
                "Device identifiers, where required.",
                "Login and access information.",
                "Usage logs and technical diagnostics.",
              ],
            },
          ],
        },
        {
          sub: "D. Wi-Fi Extender Service Information",
          blocks: [
            "When using our Wi-Fi Extender service, the platform may process technical information relating to the user's device and connected devices, including:",
            {
              list: [
                "Device name.",
                "Device type.",
                "IP address.",
                "MAC address.",
                "Device vendor.",
                "Signal strength.",
                "Data usage information.",
              ],
            },
            "This information is used to provide device management, connectivity monitoring and service-related functionality.",
          ],
        },
        {
          sub: "E. Security and Antivirus Information",
          blocks: [
            "Our Antivirus service may process technical information necessary to provide security functionality, including scan results, detected threats, software status, system information and diagnostic logs, depending on the features enabled.",
          ],
        },
        {
          sub: "F. VPN Service Information",
          blocks: [
            "Our VPN service may process technical information required for authentication, connection management, troubleshooting and service operation.",
            "The information processed may depend on the VPN infrastructure, configuration and third-party service providers involved.",
          ],
        },
      ],
    },
    {
      heading: "3. How We Use Your Information",
      blocks: [
        "We use collected information for legitimate business and service-related purposes, including:",
        {
          list: [
            "Creating and managing user accounts.",
            "Processing subscription purchases and payments.",
            "Activating and managing software licences.",
            "Providing VPN, Antivirus and Wi-Fi Extender services.",
            "Managing device connections and subscription access.",
            "Providing customer support.",
            "Identifying technical issues and improving performance.",
            "Detecting fraudulent transactions and unauthorised activities.",
            "Communicating important service updates.",
            "Complying with applicable legal and regulatory requirements.",
          ],
        },
      ],
    },
    {
      heading: "4. Cookies and Tracking Technologies",
      blocks: [
        "Our website may use cookies and similar technologies to:",
        {
          list: [
            "Maintain website functionality.",
            "Remember user preferences.",
            "Improve website performance.",
            "Understand website usage.",
            "Support security and fraud prevention.",
          ],
        },
        "Users may manage or disable cookies through their browser settings. However, certain website features may not function properly if cookies are disabled.",
      ],
    },
    {
      heading: "5. Sharing of Information",
      blocks: [
        "We do not sell users' personal information.",
        "We may share relevant information with:",
        {
          list: [
            "Payment gateway providers for processing transactions.",
            "Hosting and cloud infrastructure providers.",
            "Software and technology service providers.",
            "Customer support and operational partners.",
            "Legal or regulatory authorities where required by law.",
          ],
        },
        "Such sharing is limited to what is reasonably necessary for the relevant purpose and subject to applicable legal requirements.",
      ],
    },
    {
      heading: "6. Data Storage and Security",
      blocks: [
        "We implement reasonable technical and organisational security measures to protect personal information against unauthorised access, alteration, disclosure, loss or misuse.",
        "These measures may include access controls, authentication procedures, security monitoring and encryption where appropriate.",
        "However, no internet-based system can guarantee absolute security. Users are also responsible for maintaining the confidentiality of their login credentials.",
      ],
    },
    {
      heading: "7. Data Retention",
      blocks: [
        "We retain personal information only for as long as reasonably necessary to:",
        {
          list: [
            "Provide our services.",
            "Maintain subscription and transaction records.",
            "Resolve disputes and customer complaints.",
            "Meet legal, accounting and regulatory obligations.",
            "Prevent fraud and unauthorised activity.",
          ],
        },
        "Information that is no longer required will be deleted, anonymised or securely disposed of, subject to applicable legal requirements.",
      ],
    },
    {
      heading: "8. International Data Processing",
      blocks: [
        "Certain technology, hosting, software or payment service providers may process information in locations outside the user's country.",
        "Where personal information is transferred internationally, we will take steps to ensure that such processing complies with applicable data protection requirements.",
      ],
    },
    {
      heading: "9. User Rights and Choices",
      blocks: [
        "Subject to applicable law, users may have the right to:",
        {
          list: [
            "Request access to their personal information.",
            "Request correction of inaccurate information.",
            "Request deletion of personal information where legally permissible.",
            "Withdraw consent where processing is based on consent.",
            "Raise concerns regarding the processing of personal information.",
            "Submit privacy-related complaints or requests.",
          ],
        },
        "Requests can be submitted using the contact details provided below. We may need to verify the identity of the person making a request before processing it.",
      ],
    },
    {
      heading: "10. Third-Party Websites",
      blocks: [
        "Our website may contain links to third-party websites or services. We are not responsible for the privacy practices, content or security policies of external websites.",
        "Users are encouraged to review the relevant third-party privacy policies before sharing information.",
      ],
    },
    {
      heading: "11. Children's Privacy",
      blocks: [
        "Our services are not specifically designed for children. We do not knowingly collect personal information from children in violation of applicable laws.",
        "If we become aware that personal information has been collected unlawfully, we will take appropriate steps to address the issue.",
      ],
    },
    {
      heading: "12. Changes to This Privacy Policy",
      blocks: [
        "We may update this Privacy Policy periodically to reflect changes in our services, data practices or applicable laws.",
        "Any updates will be published on this website with a revised effective date.",
      ],
    },
    {
      heading: "13. Contact and Grievance Redressal",
      blocks: [
        "For privacy-related questions, requests or complaints, please contact:",
        { contact: true },
        "We will review and respond to privacy-related requests within the timelines prescribed by applicable law.",
      ],
    },
  ],
};

export const REFUND = {
  eyebrow: "Legal",
  title: "Refund and Cancellation Policy",
  sections: [
    {
      heading: "1. Introduction",
      blocks: [
        "At Bypass365, we provide subscription-based digital utility services, including VPN, Antivirus and Wi-Fi Extender solutions.",
        "This Refund and Cancellation Policy explains the conditions under which customers may request cancellation, refunds or assistance relating to payments and subscription activation.",
        "By purchasing a subscription through our website, you acknowledge and agree to this policy, subject to applicable consumer protection laws.",
      ],
    },
    {
      heading: "2. Nature of Our Services",
      blocks: [
        "All Bypass365 services are digital subscription-based products. These include:",
        {
          list: [
            "VPN Service: Subscription-based internet privacy and security services.",
            "Antivirus Service: Digital security software for supported Windows and Mac devices.",
            "Wi-Fi Extender Service: Software-based functionality that enables supported Windows laptops and Android devices to extend or share an internet connection.",
          ],
        },
        "Since these services involve digital access, software activation and licence allocation, refund requests are assessed based on the circumstances of each case.",
      ],
    },
    {
      heading: "3. Refund Eligibility",
      blocks: [
        "Customers may request a refund in the following circumstances:",
        {
          sub: "A. Duplicate Payment",
          blocks: [
            "If a customer is charged more than once for the same subscription due to a technical or payment-processing error, the duplicate amount may be refunded after verification.",
          ],
        },
        {
          sub: "B. Failed Payment but Amount Debited",
          blocks: [
            "If the payment amount has been debited from the customer's account but the subscription has not been activated, the customer may contact our support team.",
            "We will verify the transaction and either activate the subscription or initiate an eligible refund.",
          ],
        },
        {
          sub: "C. Technical Issues Preventing Activation",
          blocks: [
            "If a customer is unable to activate or access the purchased service due to a technical issue attributable to our platform, and the issue cannot be resolved within a reasonable period, the customer may be eligible for a refund.",
          ],
        },
        {
          sub: "D. Incorrect Charges",
          blocks: [
            "If an incorrect amount has been charged due to a billing or system error, the excess amount may be refunded following verification.",
          ],
        },
        {
          sub: "E. Other Legally Applicable Circumstances",
          blocks: [
            "Refund requests will also be considered wherever a refund or remedy is required under applicable consumer protection laws.",
          ],
        },
      ],
    },
    {
      heading: "4. Non-Refundable Circumstances",
      blocks: [
        "Except where required by applicable law or expressly approved by us, refunds will generally not be provided in the following circumstances:",
        {
          list: [
            "The subscription has been successfully activated and the customer has accessed or used the service.",
            "The customer changes their mind after successful activation.",
            "The customer is unable to use the service due to an unsupported device or operating system.",
            "The issue arises from the customer's internet connection, device configuration or third-party network.",
            "The customer provides incorrect device or account information.",
            "The customer violates our Terms and Conditions.",
            "The customer fails to follow the installation or activation instructions.",
          ],
        },
        "However, every request will be assessed individually, and nothing in this section limits any mandatory rights available to customers under applicable law.",
      ],
    },
    {
      heading: "5. Subscription Cancellation",
      blocks: [
        "Customers may request cancellation of their subscription by contacting our support team through the official contact details provided on the website.",
        "Where recurring billing or automatic renewal is enabled:",
        {
          list: [
            "Customers may request cancellation of future renewals.",
            "Cancellation will prevent subsequent renewal charges once successfully processed.",
            "The current subscription will generally remain accessible until the end of the already-paid subscription period, unless otherwise stated.",
            "Cancellation of a subscription does not automatically entitle the customer to a refund for an amount already paid.",
          ],
        },
        "Customers should submit cancellation requests before the next scheduled billing date to avoid a subsequent renewal charge.",
      ],
    },
    {
      heading: "6. Automatic Renewal and Recurring Payments",
      blocks: [
        "Where an automatic renewal or recurring payment facility is offered, the renewal terms, billing amount and frequency will be communicated during checkout.",
        "Customers authorise recurring charges only through the applicable payment authorisation process.",
        "If a customer wishes to discontinue recurring payments, they should cancel the subscription through the available account facility or contact our support team. Customers may also need to revoke an applicable payment mandate through their bank or payment application.",
      ],
    },
    {
      heading: "7. Refund Request Procedure",
      blocks: [
        "To request a refund, customers should contact our support team with the following information:",
        {
          list: [
            "Registered name.",
            "Registered email address or mobile number.",
            "Transaction reference or payment ID.",
            "Date of payment.",
            "Subscription purchased.",
            "Reason for requesting a refund.",
            "Relevant payment confirmation or supporting documents, if required.",
          ],
        },
        "Our team may request additional information to verify the transaction and assess the request.",
      ],
    },
    {
      heading: "8. Refund Processing Time",
      blocks: [
        "Once a refund request has been reviewed and approved:",
        {
          list: [
            "The refund will be initiated through the applicable payment channel.",
            "The amount will generally be returned to the original payment method.",
            "The time taken for the refund to reflect in the customer's account may depend on the payment gateway, bank or financial institution.",
          ],
        },
        "Customers will be informed once the refund has been initiated. The actual credit timeline may vary depending on the payment provider.",
      ],
    },
    {
      heading: "9. Subscription Access After Refund",
      blocks: [
        "Once a refund is approved and processed, we reserve the right to deactivate the relevant subscription or software licence associated with the refunded transaction.",
        "For device-linked licences, access may be discontinued as part of the refund process.",
      ],
    },
    {
      heading: "10. Failed or Pending Transactions",
      blocks: [
        "In certain cases, a payment may remain pending or show as processing due to banking or payment gateway delays.",
        "Customers are advised to check their transaction status before making another payment.",
        "If an amount has been debited but the subscription remains inactive, customers should contact our support team with the transaction reference. We will investigate the issue and take the necessary action after verification.",
      ],
    },
    {
      heading: "11. Policy Updates",
      blocks: [
        "Bypass365 reserves the right to revise this Refund and Cancellation Policy from time to time.",
        "Any changes will be published on this website with the updated effective date.",
      ],
    },
    {
      heading: "12. Contact Information",
      blocks: [
        "For refund, cancellation or payment-related assistance, please contact:",
        { contact: true },
      ],
    },
  ],
};
