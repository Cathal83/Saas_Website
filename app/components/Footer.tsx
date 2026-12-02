import Link from "next/link"

import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import { companyLinks, productLinks, supportLinks } from '@/app/data/SiteLinks';

const Footer = () => {
  return (
    <footer className="next-footer">
        <div className="container">
            <div className="next-footer-links-container">
                <div className="next-footer-content">
                    <div className = "next-footer-logo">    
                        <Link href="/"><img src="https://www.sage.com/en-gb/-/media/images/sagedotcom/master/global%20navigation/sage-logo.svg?iar=0&hash=F4B50BF52FD8E47167244448703DEE3E" alt="Saiste Next Logo" title="Saiste Next Homepage" /></Link>
                    </div>
                </div>
                <div className="next-footer-content">
                    <div className = "next-footer-logo">    
                    </div>
                </div>
                <div className="next-footer-content">
                    <div className="next-footer-social-links">
                        <Link className="next-social-icon next-facebook" href="https://www.facebook.com/SageIreland"><FaFacebookF /></Link>
                        <Link className="next-social-icon next-twitter" href="https://twitter.com/sageireland"><FaXTwitter /></Link>
                        <Link className="next-social-icon next-linkedin" href="https://www.linkedin.com/company/sage-software/"><FaLinkedinIn /></Link>
                    </div>
                </div>
            </div>
            <div className="next-footer-links-container">
                <div className="next-footer-content">
                    <h4>Company</h4>  
                    <ul>
                        {companyLinks.map((link) => (
                            <li key={link.name}><Link href={link.url}>{link.name}</Link></li>
                        ))}
                    </ul>
                </div>
                <div className="next-footer-content">
                    <h4>Products</h4>   
                    <ul>
                        {productLinks.map((link) => (
                            <li key={link.name}><Link href={link.url}>{link.name}</Link></li>
                        ))}
                    </ul>
                </div>
                <div className="next-footer-content">
                    <h4>Support & Training</h4>   
                    <ul>
                        {supportLinks.map((link) => (
                            <li key={link.name}><Link href={link.url}>{link.name}</Link></li>
                        ))}
                    </ul>
                </div>
            </div>
            <p className="next-footer-copyright">© 2024 Saiste Next App. All rights reserved.</p>
        </div>
    </footer>
  )
}

export default Footer