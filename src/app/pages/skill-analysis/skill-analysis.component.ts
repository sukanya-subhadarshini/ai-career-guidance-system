import { Component } from '@angular/core';

@Component({
  selector: 'app-skill-analysis',
  templateUrl: './skill-analysis.component.html',
  styleUrls: ['./skill-analysis.component.css']
})
export class SkillAnalysisComponent {

  selectedSkill = '';

  showResult = false;

  skillLevel = '';
  confidenceScore = '';
  strengths = '';
  weaknesses = '';
  opportunities = '';
  improvementTips = '';

  analyzeSkill() {

    this.showResult = true;

    if(this.selectedSkill === 'Python') {

      this.skillLevel = 'Advanced Beginner';

      this.confidenceScore = '94%';

      this.strengths =
      'Excellent for AI, Machine Learning, Data Science and Automation.';

      this.weaknesses =
      'Need stronger problem solving and project experience.';

      this.opportunities =
      'AI Engineer, Data Scientist, Python Developer.';

      this.improvementTips =
      'Build AI projects, learn DSA and create a GitHub portfolio.';
    }

    else if(this.selectedSkill === 'Java') {

      this.skillLevel = 'Intermediate';

      this.confidenceScore = '91%';

      this.strengths =
      'Strong backend development and enterprise applications.';

      this.weaknesses =
      'Need modern frameworks and DSA practice.';

      this.opportunities =
      'Software Developer, Backend Engineer, Full Stack Developer.';

      this.improvementTips =
      'Learn Spring Boot and practice coding interviews.';
    }

    else if(this.selectedSkill === 'Angular') {

      this.skillLevel = 'Intermediate';

      this.confidenceScore = '92%';

      this.strengths =
      'Modern frontend development and responsive UI building.';

      this.weaknesses =
      'Need API integration and advanced state management.';

      this.opportunities =
      'Frontend Developer, UI Engineer, Full Stack Developer.';

      this.improvementTips =
      'Build complete projects and learn backend integration.';
    }

    else if(this.selectedSkill === 'AI / ML') {

      this.skillLevel = 'Emerging Talent';

      this.confidenceScore = '96%';

      this.strengths =
      'Future-ready skill with huge industry demand.';

      this.weaknesses =
      'Requires mathematics and practical project exposure.';

      this.opportunities =
      'AI Engineer, ML Engineer, Research Scientist.';

      this.improvementTips =
      'Build ML models and participate in AI competitions.';
    }

    else {

      this.skillLevel = 'Beginner';

      this.confidenceScore = '85%';

      this.strengths =
      'Every skill can become valuable through practice.';

      this.weaknesses =
      'Need consistency and learning roadmap.';

      this.opportunities =
      'Many career opportunities available.';

      this.improvementTips =
      'Practice daily and build projects.';
    }
  }
}