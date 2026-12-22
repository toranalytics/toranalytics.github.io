import React from 'react';

import { Project } from '@/src/type';

import Image from '../Image';
import * as S from './styled';

type ProjectCardProps = {
  project: Project;
};

export function ProjectLinks({ project, en = false }: ProjectCardProps & { en?: boolean }) {
  const labels = {
    appStore: 'App Store',
    googlePlay: 'Google Play',
    microsoftStore: 'Microsoft Store',
    github: 'GitHub',
    post: en ? 'Story' : '만든 이야기',
    naming: en ? 'Renaming' : '이름을 바꾼 이유',
    experiment: en ? 'Experiment' : '실험',
    demo: en ? 'Demo' : '데모',
  };
  return (
    <S.ProjectLinkList>
      {(Object.keys(labels) as (keyof Project['links'])[]).map((key) => {
        const href = project.links[key];
        return (
          href && (
            <S.ProjectLink key={key} href={href} aria-label={project.title + ' · ' + labels[key]}>
              {labels[key]}
            </S.ProjectLink>
          )
        );
      })}
    </S.ProjectLinkList>
  );
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <S.Wrapper>
      <S.ImageSection>
        {project.thumbnailUrl.startsWith('/') ? (
          <img src={project.thumbnailUrl} alt={project.title} loading='lazy' />
        ) : (
          <Image alt={project.title} src={project.thumbnailUrl} />
        )}
      </S.ImageSection>

      <S.Content>
        <S.TechList>
          {project.techStack.map((tech, index) => (
            <S.Tech key={index}>{tech}</S.Tech>
          ))}
        </S.TechList>

        <S.Title>{project.title}</S.Title>
        <S.Description>{project.description}</S.Description>

        <ProjectLinks project={project} />
      </S.Content>
    </S.Wrapper>
  );
};

export default ProjectCard;
