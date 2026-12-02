import { Route, Switch } from 'wouter';
import { AgentFeedback, RunableBadge } from '@runablehq/website-runtime';
import { Provider } from './components/provider';
import Index from './pages/index';
import ProductPage, { NotFound } from './pages/product';

export default function App() {
  return <Provider>
    <Switch>
      <Route path="/" component={Index} />
      <Route path="/solucoes/:slug" component={ProductPage} />
      <Route component={NotFound} />
    </Switch>
    {import.meta.env.DEV && <AgentFeedback />}
    <RunableBadge />
  </Provider>;
}
