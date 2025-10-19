import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { homeAssets } from "../assets/assets";
import { useAnimation } from "../contexts/AnimationContext";

const Footer = () => {
    const { Animated } = useAnimation();
    const currentYear = new Date().getFullYear();
    
    // Data arrays
    const socialLinks = [
        { name: "Facebook", icon: "fa-brands fa-facebook-f", url: "https://facebook.com/raqnalconsultancy", ariaLabel: "Visit our Facebook page" },
        { name: "Instagram", icon: "fa-brands fa-instagram", url: "https://instagram.com/raqnalconsultancy", ariaLabel: "Visit our Instagram profile" },
        { name: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "https://linkedin.com/company/raqnal-consultancy", ariaLabel: "Visit our LinkedIn company page" },
        { name: "Twitter", icon: "fa-brands fa-twitter", url: "https://twitter.com/raqnalconsult", ariaLabel: "Visit our Twitter profile" }
    ];

    const quickLinks = [
        { name: "Home", url: "/" },
        { name: "About Us", url: "/services" },
        { name: "Services", url: "/services" },
        { name: "Colleges", url: "/colleges" },
        { name: "Contact", url: "/contact" }
    ];

    const services = [
        "International Admissions",
        "Career Counselling", 
        "IT Education",
        "Medical Care Referrals",
        "IT Solutions"
    ];

    const collegeLinks = [
        { name: "KIIT", url: "/college/kiit" },
        { name: "Marwadi University", url: "/college/marwadi" },
        { name: "RK University", url: "/college/rku" },
        { name: "Sharda University", url: "/college/sharda" },
        { name: "Parul University", url: "/college/parul" },
        { name: "Lovely Professional University", url: "/college/lovely" }
    ];

    const legalLinks = [
        { name: "Privacy Policy", url: "/privacy-policy" },
        { name: "Terms of Service", url: "/terms" },
        { name: "Sitemap", url: "/sitemap" },
        { name: "Accessibility", url: "/accessibility" }
    ];

    // Contact information items
    const contactItems = [
        { 
            icon: "fa-solid fa-location-dot", 
            content: <address className="not-italic leading-relaxed text-gray-200">9th Street Sinkor, 1000 Monrovia 10 Liberia</address> 
        },
        { 
            icon: "fa-solid fa-phone", 
            content: (
                <div className="flex flex-col gap-1">
                    <a href="tel:+917600300778" className="text-gray-200 hover:text-(--primary-color) transition-colors duration-300 hover:underline">+91-7600300778</a>
                    <a href="tel:+231776530971" className="text-gray-200 hover:text-(--primary-color) transition-colors duration-300 hover:underline">+231-776530971</a>
                </div>
            ) 
        },
        { 
            icon: "fa-solid fa-envelope", 
            content: <a href="mailto:raqnalconsultancy@gmail.com" className="text-gray-200 hover:text-(--primary-color) transition-colors duration-300 hover:underline break-all">raqnalconsultancy@gmail.com</a> 
        }
    ];

    // Reusable section components
    const ContactSection = () => (
        <div className="text-start">
            <h3 className="mb-4 text-lg font-semibold text-white md:text-xl md:mb-6">Get In Touch</h3>
            <div className="space-y-3 md:space-y-4">
                {contactItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 text-sm font-normal md:text-base">
                        <FontAwesomeIcon icon={item.icon} aria-hidden="true" className="text-(--primary-color) text-base mt-0.5 flex-shrink-0 md:text-lg" />
                        {item.content}
                    </div>
                ))}
            </div>
        </div>
    );

    const LinksSection = ({ title, items, isNav = false }) => (
        <div className="text-start">
            <h3 className="mb-4 text-lg font-semibold text-white md:text-xl md:mb-6">{title}</h3>
            {isNav ? (
                <nav aria-label={`${title} navigation`}>
                    <ul className="space-y-2 md:space-y-3">
                        {items.map((item, index) => (
                            <li key={index}>
                                <a href={item.url} className="text-sm font-normal text-gray-200 hover:text-(--primary-color) transition-colors duration-300 hover:underline inline-block py-1 md:text-base">
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            ) : (
                <ul className="space-y-2 md:space-y-3">
                    {items.map((item, index) => (
                        <li key={index} className="py-1 text-sm font-normal text-gray-200 md:text-base">
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

    const SocialLinks = () => (
        <div className="flex flex-col items-center mb-6 md:mb-8">
            <h4 className="mb-3 text-base font-medium text-white md:text-lg md:mb-4">Follow Us</h4>
            <div className="flex items-center gap-3 md:gap-4">
                {socialLinks.map((social, index) => (
                    <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel}
                        className="flex items-center justify-center w-8 h-8 border border-gray-400 rounded-full cursor-pointer hover:bg-(--primary-color) hover:border-(--primary-color) hover:text-white duration-300 transition-all hover:scale-110 md:w-10 md:h-10"
                    >
                        <FontAwesomeIcon icon={social.icon} className="text-base md:text-lg" />
                    </a>
                ))}
            </div>
        </div>
    );

    const LegalLinks = () => (
        <div className="mb-4 md:mb-6">
            <nav aria-label="Legal links">
                <ul className="flex flex-wrap justify-center gap-4 text-xs md:gap-6 md:text-sm">
                    {legalLinks.map((link, index) => (
                        <li key={index}>
                            <a href={link.url} className="text-gray-300 hover:text-(--primary-color) transition-colors duration-300 hover:underline">
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );

    return (
        <Animated className="bg-(--secondary-color) text-(--background-color) py-8 px-4 border-t-0 border-[#9c9c9c] mt-16 md:py-12 md:px-6 md:mt-20" role="contentinfo">
            <div className="mx-auto max-w-7xl">
                {/* Top Section - Logo & Description */}
                <div className="mb-12 text-center md:mb-16">
                    <img 
                        src={homeAssets.logo} 
                        className="w-32 h-auto mx-auto mb-6 md:w-40 md:mb-8" 
                        alt="RaqNal Consultancy Liberia - Educational Consultancy Services"
                        title="RaqNal Consultancy Liberia"
                    />
                    <p className="max-w-2xl mx-auto text-sm font-light leading-relaxed tracking-wide text-gray-200 md:text-base md:max-w-4xl">
                        RaqNal Consultancy Liberia is a trusted educational consultancy dedicated to guiding students and professionals towards global opportunities. We offer comprehensive services in international admissions, career counselling, IT education, medical care referrals, and IT solutions — empowering individuals and organizations to achieve their goals with expert support and reliable service.
                    </p>
                </div>
                
                {/* Middle Section - Links & Information */}
                {/* Mobile: List layout */}
                <div className="mb-12 space-y-8 md:hidden">
                    <ContactSection />
                    <LinksSection title="Quick Links" items={quickLinks} isNav />
                    <LinksSection title="Our Services" items={services} />
                    <LinksSection title="Colleges" items={collegeLinks} isNav />
                </div>

                {/* Tablet & Desktop: Grid layout */}
                <div className="hidden grid-cols-2 gap-8 mb-12 md:grid md:grid-cols-3 lg:grid-cols-4 md:gap-12 md:mb-16">
                    <ContactSection />
                    <LinksSection title="Quick Links" items={quickLinks} isNav />
                    <LinksSection title="Our Services" items={services} />
                    <LinksSection title="Colleges" items={collegeLinks} isNav />
                </div>

                {/* Bottom Section - Social & Legal */}
                <div className="pt-6 border-t border-gray-600 md:pt-8">
                    <SocialLinks />
                    <LegalLinks />
                    <div className="text-center">
                        <p className="text-xs font-light text-gray-400 md:text-sm">
                            © {currentYear} Raqnal Consultancy Liberia. All rights reserved. | 
                            Registered Educational Consultancy | Liberian Business Registry
                        </p>
                        <p className="mt-1 text-xs text-gray-500 md:mt-2">
                            Transforming futures through education and technology
                        </p>
                    </div>
                </div>
            </div>
        </Animated>
    );
};

export default Footer;