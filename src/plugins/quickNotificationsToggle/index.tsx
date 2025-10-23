/*
 * Vencord, a modification for Discord's desktop app
 * Copyright (c) 2023 Vendicated and contributors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import ErrorBoundary from "@components/ErrorBoundary";
import { Devs } from "@utils/constants";
import definePlugin from "@utils/types";
import "./styles.css";

const NotificationsPopupButton = () => {
    return (
        <div style={{ color: 'var(--text-default)' }}>
            <p>Test</p>
        </div>
    );
};

export default definePlugin({
    dependencies: [],
    name: "QuickNotificationsToggle",
    description: "Show quick toggle for notifications in the input / output section.",
    authors: [Devs.mcsy],
    patches: [
        {
            find: 'shouldShowOutputDeviceChangedTooltip:C})]',
            replacement: {
                match: /shouldShowOutputDeviceChangedTooltip:C}\)]/,
                replace: "$&.concat([$self.notificationsPopoutComponent()])"
            },
        }
    ],
    notificationsPopoutComponent: () => (
        <ErrorBoundary noop>
            <NotificationsPopupButton />
        </ErrorBoundary>
    ),
    renderChatBarButton: NotificationsPopupButton,
});