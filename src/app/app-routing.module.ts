import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LogoutComponent } from './logout/logout.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CareerRecommendationComponent } from './pages/career-recommendation/career-recommendation.component';
import { SkillAnalysisComponent } from './pages/skill-analysis/skill-analysis.component';
import { RoadmapComponent } from './pages/roadmap/roadmap.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'career-recommendation', component: CareerRecommendationComponent },
  { path: 'skill-analysis', component: SkillAnalysisComponent },
  { path: 'roadmap', component: RoadmapComponent },
  { path: 'profile', component: ProfileComponent },
 { path: 'logout', component: LogoutComponent },

  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}