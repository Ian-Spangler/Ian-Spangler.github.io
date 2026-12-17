import { getCollection } from 'astro:content';
import { fileOrder } from './fileOrder';

export type Lang = 'en' | 'ko';
const base = import.meta.env.BASE_URL;

/** Site path for a language: path('ko', 'projects/robocar/') -> '/ko/projects/robocar/'. */
export const path = (lang: Lang, p = '') => `${base}${lang === 'ko' ? 'ko/' : ''}${p}`;

/** The same page in the other language, from the current URL path. */
export function otherLangPath(pathname: string): { lang: Lang; href: string } {
  const rest = pathname.slice(base.length);
  return rest.startsWith('ko/') || rest === 'ko'
    ? { lang: 'en', href: base + rest.replace(/^ko\/?/, '') }
    : { lang: 'ko', href: `${base}ko/${rest}` };
}

/** English projects have plain ids; Korean ones live in projects/ko/ and get ids like 'ko/robocar'. */
export async function projectsFor(lang: Lang) {
  const all = await getCollection('projects', (p) => (lang === 'ko' ? p.id.startsWith('ko/') : !p.id.includes('/')));
  return all.sort((a, b) => a.data.order - b.data.order);
}
export const slugOf = (id: string) => id.replace(/^ko\//, '');

type DataName = 'experience' | 'education' | 'volunteering' | 'certificates' | 'skills';
export async function dataFor<N extends DataName>(name: N, lang: Lang) {
  const collection = (lang === 'ko' ? `${name}Ko` : name) as N;
  return fileOrder(await getCollection(collection), `src/data/${lang === 'ko' ? 'ko/' : ''}${name}.yaml`);
}

export const ui = {
  en: {
    name: 'Hyunwook (Ian) Park',
    title: 'Hyunwook (Ian) Park · Robotics, NUS',
    description: "Robotics-focused Electrical Engineering student at NUS. Humanoid manipulation, teleoperation and learned policies (ACT) on real robots. Aiming for a robotics master's or PhD in physical AI from Fall 2028.",
    skip: 'Skip to content',
    nav: { projects: 'Projects', experience: 'Experience', education: 'Education', skills: 'Skills', contact: 'Contact' },
    theme: 'Switch colour theme',
    switchTo: '한국어',
    switchLabel: '한국어로 보기',
    footer: 'Built with Astro',
    source: 'Source',
    heroAlt: 'The humanoid robot I worked on at A*STAR ARTC, between three assembly workstations, with a dexterous hand and a parallel gripper.',
    heroCaption: 'Fig. 1 — Mobile-base humanoid with a dexterous hand and a gripper, in the three-station assembly cell I worked on at A*STAR ARTC (2026)',
    statement: 'I build learning-based manipulation for real robots. Electrical Engineering (Robotics) at NUS, Singapore.',
    intro: "In 2026, at A*STAR ARTC, I built the ROS 2 stack for a mobile-base humanoid, collected 1,000+ teleoperation episodes and deployed ACT policies for autonomous assembly. Next, I want to study how learned policies can use force-torque data for contact-rich manipulation with dexterous hands, in a robotics master's or PhD from Fall 2028.",
    resume: 'Resume (PDF)',
    emailMe: 'Email me',
    filter: 'Filter projects',
    all: 'All',
    workplace: 'Workplace',
    personal: 'Personal / academic',
    upcoming: 'Upcoming',
    volunteering: 'Volunteering',
    certificates: 'Certificates',
    eduCerts: 'Education and certificates',
    credential: 'Credential ID',
    contactText: "Email is the best way to reach me. I'm happy to talk about research internships and graduate positions in robot learning.",
    headshotAlt: 'Portrait of Hyunwook Park',
    readProject: 'Read the project',
    projectDetails: 'Project details →',
    media: 'Media and links',
    allProjects: '← All projects',
    playVideo: 'Play video:',
  },
  ko: {
    name: '박현욱 (Ian Park)',
    title: '박현욱 (Ian Park) · 로보틱스, NUS',
    description: '싱가포르국립대학교(NUS)에서 로보틱스를 전공하는 전기공학도입니다. 실제 로봇에서의 휴머노이드 매니퓰레이션, 원격조작, 학습 정책(ACT). 2028년 가을 피지컬 AI 분야 로보틱스 석·박사 과정 진학을 목표로 합니다.',
    skip: '본문으로 건너뛰기',
    nav: { projects: '프로젝트', experience: '경력', education: '학력', skills: '기술', contact: '연락처' },
    theme: '색상 테마 전환',
    switchTo: 'English',
    switchLabel: 'View in English',
    footer: 'Astro로 제작',
    source: '소스 코드',
    heroAlt: 'A*STAR ARTC에서 작업한 휴머노이드 로봇. 덱스터러스 핸드와 평행 그리퍼를 달고 세 개의 조립 작업대 사이에 서 있습니다.',
    heroCaption: '그림 1 — 덱스터러스 핸드와 그리퍼를 단 모바일 베이스 휴머노이드와, 2026년 A*STAR ARTC에서 작업한 3개 스테이션 조립 셀',
    statement: '실제 로봇을 위한 학습 기반 매니퓰레이션을 만듭니다. 싱가포르국립대학교(NUS) 전기공학 로보틱스 전공.',
    intro: '2026년 A*STAR ARTC에서 모바일 베이스 휴머노이드의 ROS 2 스택을 구축하고, 1,000개 이상의 원격조작 에피소드를 수집했으며, 자율 조립을 위한 ACT 정책을 배포했습니다. 앞으로는 학습된 정책이 힘·토크(force-torque) 데이터를 활용해 덱스터러스 핸드로 접촉이 많은 조작을 수행하는 방법을 연구하고 싶습니다. 2028년 가을 로보틱스 석사 또는 박사 과정 진학을 목표로 하고 있습니다.',
    resume: '이력서 (PDF, 영문)',
    emailMe: '이메일 보내기',
    filter: '프로젝트 필터',
    all: '전체',
    workplace: '실무',
    personal: '개인·학업',
    upcoming: '예정',
    volunteering: '봉사활동',
    certificates: '자격증',
    eduCerts: '학력과 자격증',
    credential: '자격 증명 ID',
    contactText: '연락은 이메일이 가장 좋습니다. 연구 인턴십과 로봇 학습 분야 대학원 진학에 관한 이야기를 환영합니다.',
    headshotAlt: '박현욱 프로필 사진',
    readProject: '프로젝트 자세히 보기',
    projectDetails: '프로젝트 자세히 보기 →',
    media: '미디어와 링크',
    allProjects: '← 전체 프로젝트',
    playVideo: '동영상 재생:',
  },
} as const;
