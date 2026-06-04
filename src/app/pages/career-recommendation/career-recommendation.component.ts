import { Component } from '@angular/core';

@Component({
  selector: 'app-career-recommendation',
  templateUrl: './career-recommendation.component.html',
  styleUrls: ['./career-recommendation.component.css']
})
export class CareerRecommendationComponent {

  education = '';
  stream = '';
  selectedSkill = '';
  selectedInterest = '';

  showResult = false;

  recommendedCareer = '';
  salary = '';
  futureScope = '';
  confidenceScore = '';

  careerDescription = '';
  motivationMessage = '';

  roadmap: string[] = [];
  companies: string[] = [];

  streams: string[] = [];

  onEducationChange() {

    if (this.education === '12th') {

      this.streams = [
        'Science',
        'Commerce',
        'Arts'
      ];

    } else if (this.education === 'B.Tech') {

      this.streams = [
        'CSE',
        'ECE',
        'EEE',
        'EIE',
        'Mechanical',
        'Civil'
      ];

    } else if (this.education === 'BCA') {

      this.streams = [
        'Computer Applications'
      ];

    } else if (this.education === 'B.Sc') {

      this.streams = [
        'Computer Science',
        'Mathematics',
        'Physics'
      ];

    } else {

      this.streams = [];
    }
  }

  generateCareer() {

    this.showResult = true;

    /* AI Engineer */

    if (
      this.selectedSkill === 'Python' &&
      this.selectedInterest === 'Artificial Intelligence'
    ) {

      this.recommendedCareer = '🤖 AI Engineer';

      this.salary = '₹12 - ₹25 LPA';

      this.futureScope = 'Excellent';

      this.confidenceScore = '95%';

      this.careerDescription =
        'AI Engineers create intelligent systems, chatbots, recommendation systems and machine learning solutions.';

      this.roadmap = [
        'Learn Python',
        'Study Data Structures',
        'Learn Machine Learning',
        'Build AI Projects',
        'Apply for Internships'
      ];

      this.companies = [
        'Google',
        'Microsoft',
        'Amazon',
        'OpenAI',
        'Infosys'
      ];

      this.motivationMessage =
        'Your interest in AI can take you into one of the fastest-growing industries in the world.';

    }

    /* Software Developer */

    else if (
      this.selectedSkill === 'Java' &&
      this.selectedInterest === 'Technology'
    ) {

      this.recommendedCareer = '💻 Software Developer';

      this.salary = '₹6 - ₹18 LPA';

      this.futureScope = 'Very High';

      this.confidenceScore = '92%';

      this.careerDescription =
        'Software Developers build websites, applications and software systems used by millions of people.';

      this.roadmap = [
        'Master Java',
        'Learn OOP Concepts',
        'Practice DSA',
        'Build Projects',
        'Prepare for Interviews'
      ];

      this.companies = [
        'TCS',
        'Infosys',
        'Wipro',
        'Accenture',
        'Google'
      ];

      this.motivationMessage =
        'Every big software engineer started by writing simple programs. Keep building projects.';

    }

    /* Data Scientist */

    else if (
      this.selectedSkill === 'Data Analysis' &&
      this.selectedInterest === 'Data Science'
    ) {

      this.recommendedCareer = '📊 Data Scientist';

      this.salary = '₹10 - ₹22 LPA';

      this.futureScope = 'Excellent';

      this.confidenceScore = '94%';

      this.careerDescription =
        'Data Scientists analyze data to help businesses make better decisions.';

      this.roadmap = [
        'Learn Python',
        'Learn Statistics',
        'Learn SQL',
        'Create Data Projects',
        'Build Portfolio'
      ];

      this.companies = [
        'Google',
        'Amazon',
        'Flipkart',
        'Deloitte',
        'IBM'
      ];

      this.motivationMessage =
        'Data is the future. Strong analytical skills can open many opportunities.';

    }

    /* Cyber Security */

    else if (
      this.selectedInterest === 'Cyber Security'
    ) {

      this.recommendedCareer = '🔐 Cyber Security Analyst';

      this.salary = '₹8 - ₹20 LPA';

      this.futureScope = 'Excellent';

      this.confidenceScore = '93%';

      this.careerDescription =
        'Cyber Security experts protect systems, networks and data from attacks.';

      this.roadmap = [
        'Learn Networking',
        'Learn Linux',
        'Study Security Concepts',
        'Practice Ethical Hacking',
        'Earn Certifications'
      ];

      this.companies = [
        'Cisco',
        'IBM',
        'Microsoft',
        'Deloitte',
        'TCS'
      ];

      this.motivationMessage =
        'As technology grows, security becomes more important every year.';

    }

    /* UI UX */

    else if (
      this.selectedInterest === 'UI/UX Design'
    ) {

      this.recommendedCareer = '🎨 UI/UX Designer';

      this.salary = '₹5 - ₹15 LPA';

      this.futureScope = 'High';

      this.confidenceScore = '90%';

      this.careerDescription =
        'UI/UX Designers create user-friendly and attractive digital experiences.';

      this.roadmap = [
        'Learn Design Principles',
        'Master Figma',
        'Create UI Projects',
        'Build Portfolio',
        'Apply for Design Roles'
      ];

      this.companies = [
        'Adobe',
        'Google',
        'Microsoft',
        'Zomato',
        'Swiggy'
      ];

      this.motivationMessage =
        'Creativity is a valuable skill. Great designers shape how people experience technology.';

    }

    /* Default */

    else {

      this.recommendedCareer = '🚀 Technology Professional';

      this.salary = '₹5 - ₹12 LPA';

      this.futureScope = 'High';

      this.confidenceScore = '88%';

      this.careerDescription =
        'Based on your profile, technology-related careers can offer strong growth opportunities.';

      this.roadmap = [
        'Improve Technical Skills',
        'Build Projects',
        'Learn Industry Tools',
        'Create Portfolio',
        'Apply for Opportunities'
      ];

      this.companies = [
        'Infosys',
        'TCS',
        'Wipro',
        'Accenture',
        'Capgemini'
      ];

      this.motivationMessage =
        'You already have the ability to succeed. Focus on learning and consistency.';
    }
  }
}