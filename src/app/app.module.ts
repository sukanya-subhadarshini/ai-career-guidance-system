import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CareerRecommendationComponent } from './pages/career-recommendation/career-recommendation.component';
import { SkillAnalysisComponent } from './pages/skill-analysis/skill-analysis.component';
import { RoadmapComponent } from './pages/roadmap/roadmap.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { HomeComponent } from './home/home.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { LogoutComponent } from './logout/logout.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    CareerRecommendationComponent,
    SkillAnalysisComponent,
    RoadmapComponent,
    ProfileComponent,
    HomeComponent,
    SidebarComponent,
    LogoutComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}