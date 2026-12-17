import { BRAND, footerColumns } from "@/lib/data";
import { PaymentIcons } from "./CryptoIcons";
import FooterLinks from "./FooterLinks";
import Logo from "./Logo";
import { AgeIcon, HandshakeIcon, InstagramIcon, MailIcon, ShieldCheck, TelegramIcon, XIcon } from "./Icons";

const badge =
  "flex h-20 items-center gap-4 rounded-md border border-badge-border bg-badge px-6 text-[16px] font-medium transition-colors duration-200 hover:bg-badge-hover";
const social =
  "grid size-[53px] place-items-center rounded-full border-[1.5px] border-social-border transition duration-200 ease-in-out hover:-translate-y-0.5 hover:border-brand hover:bg-brand";

export default function Footer() {
  return (
    <footer className="border-t border-footer-top bg-footer pt-[47px] pb-[60px]">
      {/* phones: content sits 25px inside the page gutter (45px from the screen edge) */}
      <div className="page-container max-tab:px-[25px]">
        <div className="grid gap-y-[35px] border-b border-footer-line pb-10 tab:grid-cols-3 tab:gap-y-[30px] wide:grid-cols-[1fr_220px_240px_190px] xwide:grid-cols-[1fr_263px_263px_203px]">
          <div className="col-span-full max-w-[580px] max-tab:mb-[19px] wide:col-span-1">
            <span className="mt-3 ml-1 inline-block">
              <Logo size="lg" />
            </span>
            <p className="mt-[34px] text-[16px] leading-[25px] text-ink-foot max-tab:max-w-[90%]">{BRAND.description}</p>
            <div className="mt-[47px] flex flex-col gap-3.5">
              {[
                [<MailIcon key="i" size={20} />, BRAND.supportEmail],
                [<HandshakeIcon key="i" size={20} />, BRAND.marketingEmail],
              ].map(([icon, email]) => (
                <a
                  key={email as string}
                  href={`mailto:${email}`}
                  className="inline-flex w-fit items-center gap-2 text-[16px] font-medium transition-colors duration-200 hover:text-accent"
                >
                  {icon}
                  {email}
                </a>
              ))}
            </div>
            <div className="mt-10 flex gap-[15px]">
              <a href="#" aria-label="Telegram" className={social}>
                <TelegramIcon />
              </a>
              <a href="#" aria-label="X" className={social}>
                <XIcon />
              </a>
              <a href="#" aria-label="Instagram" className={social}>
                <InstagramIcon />
              </a>
            </div>
          </div>

          {footerColumns.map((c) => (
            <FooterLinks key={c.title} title={c.title} links={c.links} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-start gap-x-[25px] gap-y-5 py-[41px] tab:gap-4 wide:flex-nowrap wide:justify-between wide:gap-0">
          <PaymentIcons />
          <span className="text-[16px] font-medium text-ink-5">&amp; more...</span>
        </div>

        <div className="grid gap-5 border-b border-footer-line pb-[58px] tab:grid-cols-2 wide:grid-cols-4">
          <div className={badge}>
            <AgeIcon />
            Responsible Gambling
          </div>
          <div className={badge}>
            <ShieldCheck />
            Provably Fair
          </div>
          <div className={badge}>
            <span className="grid size-[42px] place-items-center rounded-full bg-white leading-none text-[#9b1c2c]">
              <b className="text-[16px]">✓</b>
              <small className="-mt-2 text-[7px] font-extrabold text-[#2a9a3a]">VALID</small>
            </span>
            Licensed
          </div>
          <div className={badge}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1e7a4a] py-0.5 pr-3.5 pl-0.5 text-[14px] tracking-[1px] text-ink-link">
              <span className="grid size-[46px] place-items-center rounded-full border-[5px] border-[#19a34a] bg-white text-[24px] font-black text-[#19a34a]">
                ✓
              </span>
              <span>
                <b className="font-extrabold text-white">GAME</b>CHECK
              </span>
            </span>
          </div>
        </div>

        <div className="pt-[43px] text-[16px] font-medium text-ink-5">Copyright © 2026 {BRAND.domain}. All Rights Reserved.</div>
      </div>
    </footer>
  );
}
