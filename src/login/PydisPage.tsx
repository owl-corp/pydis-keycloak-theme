import "./main.css";
import type { ComponentProps } from "react";
import DefaultPage from "keycloakify/login/DefaultPage";

export default function PydisPage(props: ComponentProps<typeof DefaultPage>) {
    return <DefaultPage {...props} />;
}
