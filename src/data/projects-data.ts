export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  image?: string;
}
export const projects: Project[] = [{
  id: 1,
  title: ' Interview Prep Powered By AI Platform',
  description: 'Full-stack online Interview prep that is fully powered by AI to make sure you job ready.',
  techStack: ['React', 'Node.js', 'MongoDB', 'AI'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/Interview-Prep-AI',
  liveUrl: 'https://interviewprepai01.netlify.app/'
}, {
  id: 2,
  title: 'Netflix Landing Page',
  description: 'Landing Page to showcase my Frontend skills as a developer.',
  techStack: ['Javascript', 'HTML5','Tailwind'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/Netflix-Landing-Page-',
  liveUrl: 'https://moviessouthafrica.netlify.app/'
}, {
  id: 3,
  title: 'Weather Dashboard',
  description: 'Real-time weather application with forecasts, maps, and location-based alerts.',
  techStack: ['JavaScript', 'React', 'OpenWeather API', 'CSS'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/PRODIGY_WD_05',
  liveUrl: 'https://weatherappclone05.netlify.app/'
}, {
  id: 4,
  title: 'Responsive Landing Page ',
  description: 'A responsive landing page that shocase my frontend skills and creativity',
  techStack: ['Javascript', 'HTML5', 'CSS'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/PRODIGY_WD_01',
  liveUrl: 'https://prodigyinfotech01.netlify.app/'
}, {
  id: 5,
  title: 'Stopwatch Web Application',
  description: 'As much as we do have a stopwatch but its fasinating to build one from scratch by using coding.',
  techStack: ['HTML5', 'Javascript', 'CSS'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/PRODIGY_WD_02',
  liveUrl: 'https://stopwatchwebapplication02.netlify.app/'
}, {
  id: 6,
  title: 'E-commerce web application',
  description: 'Built a Full stack web application of both frontend and backend functionalities.',
  techStack: ['React Native', 'Node.js', 'MongoDB', 'Express'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/website-ant',
  liveUrl: 'https://the-ant-capital.netlify.app/'
}, {
  id: 7,
  title: 'Tic-Tac-Toe Web Application',
  description: 'Developed a Game web application that to showcase more of my Frontend skills in the field of gaming.',
  techStack: ['JavaScript', 'HTML5', 'CSS', 'TAILWIND'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/PRODIGY_WD_03',
  liveUrl: 'https://tictactoegame03.netlify.app/'
}, {
  id: 8,
  title: 'Finance-Tracking',
  description: 'Developered a Finance Tracking web application that will track peoples finances.',
  techStack: ['Flutter'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/Finance-Tracking',
  liveUrl: 'https://www.linkedin.com/posts/gugulethu-mngomezulu-9a6135246_flutter-fullstackdeveloper-keeplearning-activity-7376239835583377408-H6Js?utm_source=share&utm_medium=member_desktop&rcm=ACoAADzjRk4BOSNjkmaunQGuMsZMOh2OYEYPa9g'
}, {
  id: 9,
  title: 'Accommodation Web application',
  description: 'Cloned an Airbnb to practice to build a full working web application.',
  techStack: ['React', 'Javascript', 'Node.js', 'HTML5', 'CSS','Express.js', 'Firebase'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/Airbnb-clone1',
  liveUrl: 'https://bookstay01.netlify.app/home'
},   {
  id: 10,
  title: 'Youtube Landing Page',
  description: 'Youtube Landing page to practice frontend by cloning Youtube.',
  techStack: ['Javascript', 'HTML5', 'CSS', 'Azure'],
  githubUrl: 'https://github.com/gugulethu-mngomezulu/Youtube-Landing-Page',
  liveUrl: 'https://youtube-clone-landingpage.netlify.app/'
}];