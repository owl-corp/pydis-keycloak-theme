import "./owlcorp.css";
import { useEffect, type ComponentProps } from "react";
import DefaultPage from "keycloakify/login/DefaultPage";
import { initialiseOwlCorpStyle } from "../owlcorp/style";

export default function OwlCorpPage(props: ComponentProps<typeof DefaultPage>) {
    const { realm } = props.kcContext;

    useEffect(() => initialiseOwlCorpStyle(), []);

    return (
        <div className="owl-shell">
            <div className="owl-banner">
                <span className="owl-mark" aria-hidden="true" />
                <div>
                    <b>owl corporation limited</b>
                    <span>{realm.displayName || realm.name}</span>
                </div>
            </div>
            <main className="owl-main">
                <DefaultPage {...props} doUseDefaultCss={false} />
            </main>
            <footer className="owl-footer">
                <span>Owl Corporation</span>
                <span>Authorised users only</span>
            </footer>
        </div>
    );
}
