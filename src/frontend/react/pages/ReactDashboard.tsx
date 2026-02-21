import { DashboardApp } from '../components/DashboardApp';
import { Head } from '../components/Head';

type ReactDashboardProps = {
	cssPath: string;
	wsUrl: string;
};

export const ReactDashboard = ({ cssPath, wsUrl }: ReactDashboardProps) => (
	<html lang="en">
		<Head
			cssPath={cssPath}
			description="React 19 Real-Time Analytics Dashboard"
			font="JetBrains Mono"
			title="Analytics - React"
		/>
		<body>
			<div id="root">
				<DashboardApp wsUrl={wsUrl} />
			</div>
			<script
				dangerouslySetInnerHTML={{
					__html: `window.__INITIAL_PROPS__=${JSON.stringify({ wsUrl })}`
				}}
			/>
		</body>
	</html>
);
