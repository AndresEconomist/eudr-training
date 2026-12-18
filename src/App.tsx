import React from 'react';
import { AppStateProvider, useAppState } from './state/AppStateContext';
import { AppShell } from './components/layout/AppShell';
import { ModuleWorkspaceLayout } from './components/layout/ModuleWorkspaceLayout';
import { HomeDashboard } from './components/dashboard/HomeDashboard';
import { MeetTheTeamView } from './components/team/MeetTheTeamView';
import { Module1View } from './modules/module1/Module1View';
import { Module2View } from './modules/module2/Module2View';
import { Module3View } from './modules/module3/Module3View';
import { Module4View } from './modules/module4/Module4View';
import { Module5View } from './modules/module5/Module5View';
import { Module6View } from './modules/module6/Module6View';
import { Module7View } from './modules/module7/Module7View';
import { Module8View } from './modules/module8/Module8View';
import { Module9View } from './modules/module9/Module9View';
import { Module10View } from './modules/module10/Module10View';
import { Module11View } from './modules/module11/Module11View';
import { Module12View } from './modules/module12/Module12View';
import { Tool7DrillsView } from './modules/tool7/Tool7DrillsView';

const ActiveModuleRouter: React.FC = () => {
  const { state } = useAppState();
  switch (state.preferences.activeView) {
    case 'module_1':
      return <ModuleWorkspaceLayout moduleId={1}><Module1View /></ModuleWorkspaceLayout>;
    case 'module_2':
      return <ModuleWorkspaceLayout moduleId={2}><Module2View /></ModuleWorkspaceLayout>;
    case 'module_3':
      return <ModuleWorkspaceLayout moduleId={3}><Module3View /></ModuleWorkspaceLayout>;
    case 'module_4':
      return <ModuleWorkspaceLayout moduleId={4}><Module4View /></ModuleWorkspaceLayout>;
    case 'module_5':
      return <ModuleWorkspaceLayout moduleId={5}><Module5View /></ModuleWorkspaceLayout>;
    case 'module_6':
      return <ModuleWorkspaceLayout moduleId={6}><Module6View /></ModuleWorkspaceLayout>;
    case 'module_7':
      return <ModuleWorkspaceLayout moduleId={7}><Module7View /></ModuleWorkspaceLayout>;
    case 'module_8':
      return <ModuleWorkspaceLayout moduleId={8}><Module8View /></ModuleWorkspaceLayout>;
    case 'module_9':
      return <ModuleWorkspaceLayout moduleId={9}><Module9View /></ModuleWorkspaceLayout>;
    case 'module_10':
      return <ModuleWorkspaceLayout moduleId={10}><Module10View /></ModuleWorkspaceLayout>;
    case 'module_11':
      return <ModuleWorkspaceLayout moduleId={11}><Module11View /></ModuleWorkspaceLayout>;
    case 'module_12':
      return <ModuleWorkspaceLayout moduleId={12}><Module12View /></ModuleWorkspaceLayout>;
    case 'drills':
      return (
        <div className="mx-auto max-w-5xl">
          <Tool7DrillsView />
        </div>
      );
    case 'team':
    case 'author':
      return <MeetTheTeamView />;
    case 'dashboard':
    default:
      return <HomeDashboard />;
  }
};

export const App: React.FC = () => {
  return (
    <AppStateProvider>
      <AppShell>
        <ActiveModuleRouter />
      </AppShell>
    </AppStateProvider>
  );
};

export default App;
