import ContactForm from "../../comoponents/Contact/ContactForm";
import ContactHero from "../../comoponents/Contact/ContactHero";
import PageWrapper from "../../comoponents/PageWrapper";

const Contact = () => {
    return (
        <PageWrapper>
            <ContactHero />
            <ContactForm />
        </PageWrapper>
    )
}

export default Contact;