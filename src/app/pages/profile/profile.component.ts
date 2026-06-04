import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

  name = '';
  age = '';
  city = '';

  education = '';
  stream = '';

  strength = '';
  personality = '';

  streams: string[] = [];

  aiMessage = '';

  onEducationChange() {

    this.stream = '';

    switch(this.education) {

      case '10th':
        this.streams = [];
        break;

      case '12th':
        this.streams = [
          'Science',
          'Commerce',
          'Arts'
        ];
        break;

      case 'Diploma':
        this.streams = [
          'Computer Science',
          'Mechanical',
          'Civil',
          'Electrical',
          'Electronics'
        ];
        break;

      case 'B.Tech':
        this.streams = [
          'CSE',
          'IT',
          'ECE',
          'EEE',
          'EIE',
          'Mechanical',
          'Civil',
          'AI & ML',
          'Data Science'
        ];
        break;

      case 'BCA':
        this.streams = [
          'Computer Applications',
          'Software Development',
          'Web Development'
        ];
        break;

      case 'B.Sc':
        this.streams = [
          'Computer Science',
          'Mathematics',
          'Physics',
          'Chemistry',
          'Biotechnology'
        ];
        break;

      case 'MBA':
        this.streams = [
          'Marketing',
          'Finance',
          'Human Resource',
          'Operations',
          'Business Analytics'
        ];
        break;

      default:
        this.streams = [];
    }
  }

  generateProfileAdvice() {

    /* =========================
       10TH
    ========================= */

    if(this.education === '10th'){

      this.aiMessage =
      '🌟 You are at the beginning of your career journey. This is the perfect time to explore different subjects and discover what excites you. Focus on building strong fundamentals and confidence in learning.';

    }

    /* =========================
       12TH SCIENCE
    ========================= */

    else if(this.stream === 'Science'){

      this.aiMessage =
      '🚀 Science students have many opportunities in Engineering, Medical, Research, AI and Data Science. Strong fundamentals in Mathematics and Science can open many career paths.';

    }

    /* =========================
       12TH COMMERCE
    ========================= */

    else if(this.stream === 'Commerce'){

      this.aiMessage =
      '💼 Commerce develops business thinking and financial understanding. Careers in Finance, Banking, Accounting and Entrepreneurship are excellent options.';

    }

    /* =========================
       12TH ARTS
    ========================= */

    else if(this.stream === 'Arts'){

      this.aiMessage =
      '🎨 Arts helps build creativity, communication and social understanding. Careers in Design, Civil Services, Journalism and Education can be highly rewarding.';

    }

    /* =========================
       BTECH CSE
    ========================= */

    else if(this.stream === 'CSE'){

      this.aiMessage =
      '💻 Computer Science Engineering is one of the most versatile fields. Software Development, AI, Cyber Security and Cloud Computing offer exciting opportunities. Keep building projects and coding regularly.';

    }

    /* =========================
       BTECH IT
    ========================= */

    else if(this.stream === 'IT'){

      this.aiMessage =
      '🌐 Information Technology focuses on solving real-world problems using technology. Careers in Web Development, Software Engineering and System Administration are excellent choices.';

    }

    /* =========================
       ECE
    ========================= */

    else if(this.stream === 'ECE'){

      this.aiMessage =
      '📡 Electronics and Communication powers modern communication systems. IoT, Robotics, Embedded Systems and Telecommunications offer strong future opportunities.';

    }

    /* =========================
       EEE
    ========================= */

    else if(this.stream === 'EEE'){

      this.aiMessage =
      '⚡ Electrical Engineering drives industries, power systems and renewable energy. Your knowledge can contribute to building a smarter and greener future.';

    }

    /* =========================
       EIE
    ========================= */

    else if(this.stream === 'EIE'){

      this.aiMessage =
      '🏭 Instrumentation Engineers play an important role in automation and industrial systems. Industries increasingly need professionals who can optimize processes using technology.';

    }

    /* =========================
       AI & ML
    ========================= */

    else if(this.stream === 'AI & ML'){

      this.aiMessage =
      '🤖 Artificial Intelligence and Machine Learning are transforming every industry. Keep learning, experimenting and building AI projects. The future is full of opportunities.';

    }

    /* =========================
       DATA SCIENCE
    ========================= */

    else if(this.stream === 'Data Science'){

      this.aiMessage =
      '📊 Data Science helps organizations make better decisions using data. Strong analytical thinking and continuous learning can make you highly valuable in the industry.';

    }

    /* =========================
       MBA FINANCE
    ========================= */

    else if(this.stream === 'Finance'){

      this.aiMessage =
      '💰 Finance professionals help businesses grow through smart financial decisions. Strong analytical and decision-making skills can create excellent career opportunities.';

    }

    /* =========================
       MBA MARKETING
    ========================= */

    else if(this.stream === 'Marketing'){

      this.aiMessage =
      '📢 Marketing is about understanding people and creating value. Creativity and communication are powerful assets in this field.';

    }

    /* =========================
       DEFAULT
    ========================= */

    else{

      this.aiMessage =
      '🌟 Every field has opportunities. Your growth depends on continuous learning, confidence and practical experience. Believe in yourself and keep improving every day.';

    }

    /* =========================
       EXTRA MOTIVATION
    ========================= */

    if(this.strength === 'Problem Solving'){

      this.aiMessage +=
      ' 💪 Your problem-solving ability is a valuable skill that employers highly appreciate.';

    }

    if(this.strength === 'Communication'){

      this.aiMessage +=
      ' 🎤 Strong communication skills can help you become an effective leader and team member.';

    }

    if(this.strength === 'Leadership'){

      this.aiMessage +=
      ' 👑 Leadership skills can help you guide teams and create positive impact.';

    }

    if(this.strength === 'Creativity'){

      this.aiMessage +=
      ' 🎨 Creativity helps generate innovative ideas and unique solutions.';

    }

    if(this.personality === 'Analytical'){

      this.aiMessage +=
      ' 🧠 Your analytical mindset can help you solve complex challenges.';

    }

    if(this.personality === 'Technical'){

      this.aiMessage +=
      ' ⚙️ Your technical mindset is a strong advantage in technology-driven careers.';

    }

    if(this.personality === 'Leadership'){

      this.aiMessage +=
      ' 🌟 People with leadership qualities often inspire and motivate others.';

    }

  }

}