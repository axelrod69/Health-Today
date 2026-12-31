import '../styles/footer.css'
import '../styles/navBar.css'
import MedicalIcon from '../../assets/icons/medical.svg?react'
import getScreenSize from '../hooks/useScreenSize'
import { useLocalization } from '../../core/localization/LocalizationProvider';
import { useRef } from 'react';

function Footer() {
    const { isMobile } = getScreenSize()
    const { t, locale } = useLocalization()
    const noticeSuffix = locale === 'hi' || locale === 'bn' ? `.${locale}` : ''
    const studioDialog = useRef(null)

    const closeOnBackdrop = (event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
            event.currentTarget.close()
        }
    }

    return (
        <>
            <div className='footer'>
                <div className='footerBody'>
                    <div>
                        <div className='iconDiv'>
                            <MedicalIcon width={isMobile ? 40 : 60} height={isMobile ? 40 : 60} />
                            <div className='h2Div'>
                                <h2>{t("common.healthToday")}</h2>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h2>{t("footer.quickLinks")}</h2>
                        <a className="footerQuickLink" href="#">{t("navBar.home")}</a>
                        <a className="footerQuickLink" href="#services">{t("footer.ourServices")}</a>
                        <a className="footerQuickLink" href="#schedule">{t("footer.appointment")}</a>
                        <a className="footerQuickLink" href="#about">{t("common.aboutUs")}</a>
                    </div>
                    <div>
                        <h2>{t("footer.designedByAxelrodStudios")}</h2>
                        <button
                            type="button"
                            className="studioAboutButton"
                            aria-haspopup="dialog"
                            onClick={() => studioDialog.current.showModal()}
                        >
                            {t("common.moreAboutUs")}
                        </button>
                    </div>
                </div>
                <div className='footNote'>
                    <a href={`${import.meta.env.BASE_URL}privacy-policy${noticeSuffix}.html`}>{t("footer.privacyPolicy")}</a>
                    <a href={`${import.meta.env.BASE_URL}terms-of-use${noticeSuffix}.html`}>{t("footer.termsOfUse")}</a>
                </div>
            </div>
            <dialog
                ref={studioDialog}
                className="studioDialog"
                aria-labelledby="studioDialogTitle"
                aria-describedby="studioDialogDescription"
                onClick={closeOnBackdrop}
            >
                <div className="studioDialogHeader">
                    <h2 id="studioDialogTitle">Axelrod Studios</h2>
                    <button
                        type="button"
                        className="studioDialogClose"
                        aria-label="Close Axelrod Studios popup"
                        onClick={() => studioDialog.current.close()}
                        autoFocus
                    >
                        ✕
                    </button>
                </div>
                <div id="studioDialogDescription">
                    <p>We help people take their business and ideas online.</p>
                    <p>
                        For websites, mobile applications and end to end systems, visit{' '}
                        <a
                            href="https://www.axelrodstudios.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            www.axelrodstudios.com
                        </a>
                    </p>
                </div>
            </dialog>
        </>
    );
}

export default Footer
