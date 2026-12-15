import Section from "./Section";
import MainTitle from "./MainTitle";
import type {IContactItem} from "../types/IContactItem";
import type {ISocialLink} from "../types/ISocialLink";

interface IContactProps{
    active: boolean;
    contactItems: IContactItem[];
    socialLinks: ISocialLink[];
}

//Contact page: my contact info and profile links
function Contact({active, contactItems, socialLinks}: IContactProps){
    return (
        <Section id="contact" className="sec5 contact" active={active}>
            <div className="contact-container">
                <MainTitle lead="Contact" highlight="me" background="Contact Info" />
                <div className="contact-content-con">
                    <div className="left-contact">
                        <h4>Contact Info</h4>
                        <p>Information</p>
                        <div className="contact-info">
                            {contactItems.map((item) => (
                                <div className="contact-item" key={item.label}>
                                    <div className="icon">
                                        <i className={item.icon} aria-hidden="true" />
                                        {item.label}
                                    </div>
                                    <p>
                                        :{" "}
                                        {item.href ? (
                                            <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}>
                                                {item.text}
                                            </a>
                                        ) : (
                                            item.text
                                        )}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="contact-icons">
                            <div className="contact-icon">
                                {socialLinks.map((link) => (
                                    <a key={link.href} href={link.href} target="_blank">
                                        <i className={link.icon} aria-hidden="true" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}

export default Contact;
