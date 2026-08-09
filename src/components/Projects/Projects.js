import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaFilePdf, 
  FaExpand, 
  FaChevronDown, 
  FaChevronUp, 
  FaExternalLinkAlt, 
  FaDatabase, 
  FaFileExcel, 
  FaChartBar, 
  FaLaptopCode, 
  FaLink 
} from 'react-icons/fa';
import { projects } from '../../data/portfolio';
import { useTheme } from '../../theme/ThemeContext';
import HeroProject from './HeroProject';
// eslint-disable-next-line no-unused-vars
import PDFThumbnail from './PDFThumbnail';
import './Projects.css';

// Lazy load PDF Viewer component - only loads when user clicks
// eslint-disable-next-line no-unused-vars
const PDFViewerModal = lazy(() => import('./PDFViewerModal'));

// Helper to format description
const formatDescriptionWithBold = (desc) => {
  return desc.split('\n').map((line, i) => {
    return (
      <span key={i} className="desc-line">
        <span>{line}</span>
        {i < desc.split('\n').length - 1 && <br />}
      </span>
    );
  });
};

// Helper function to darken/lighten colors
function adjustColor(color, amount) {
  const clamp = (val) => Math.min(255, Math.max(0, val));
  let hex = color.replace('#', '');
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  let r = parseInt(hex.substring(0, 2), 16) || 0;
  let g = parseInt(hex.substring(2, 4), 16) || 0;
  let b = parseInt(hex.substring(4, 6), 16) || 0;
  r = clamp(r + amount);
  g = clamp(g + amount);
  b = clamp(b + amount);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Project Card Component - Full description display
function ProjectCard({ project, projectColor, onOpenViewer }) {
  const isPdf = project.type === 'pdf' || !!project.pdfUrl;

  const handleCardClick = () => {
    if (isPdf) {
      onOpenViewer(project);
    } else if (project.link && project.link !== '#') {
      window.open(project.link, '_blank', 'noopener,noreferrer');
    }
  };

  const getProjectIcon = () => {
    const tagsLower = (project.tags || []).map(t => t.toLowerCase());
    if (tagsLower.includes('sql') || tagsLower.includes('database')) {
      return <FaDatabase className="placeholder-icon" />;
    } else if (tagsLower.includes('excel') || tagsLower.includes('spreadsheet')) {
      return <FaFileExcel className="placeholder-icon" />;
    } else if (tagsLower.includes('power bi') || tagsLower.includes('powerbi') || tagsLower.includes('data analytics') || tagsLower.includes('analytics')) {
      return <FaChartBar className="placeholder-icon" />;
    }
    return <FaLaptopCode className="placeholder-icon" />;
  };

  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      onClick={handleCardClick}
    >
      {/* Thumbnail */}
      <div className="project-thumbnail">
        {isPdf ? (
          <>
            <PDFThumbnail 
              pdfUrl={`${process.env.PUBLIC_URL}${project.pdfUrl}`}
              projectColor={projectColor}
              projectName={project.name}
            />
            
            {/* Hover Overlay */}
            <div className="thumbnail-overlay">
              <div className="overlay-content">
                <FaExpand className="expand-icon" />
                <span>View Document</span>
              </div>
            </div>

            {/* PDF Badge */}
            <div className="pdf-badge" style={{ backgroundColor: projectColor }}>
              <FaFilePdf /> PDF
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <a
                href={`${process.env.PUBLIC_URL}${project.pdfUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-btn"
                title="Open in new tab"
                onClick={(event) => event.stopPropagation()}
              >
                <FaExternalLinkAlt />
              </a>
            </div>
          </>
        ) : (
          <div 
            className="thumbnail-placeholder"
            style={{ 
              background: `linear-gradient(135deg, ${projectColor} 0%, ${adjustColor(projectColor, -40)} 100%)`
            }}
          >
            {getProjectIcon()}
            {project.link && project.link !== '#' && (
              <div className="pdf-badge" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
                <FaLink /> Link
              </div>
            )}
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="project-content">
        <h3 className="project-name">{project.name}</h3>
        
        {/* Full Description */}
        <div className="project-description">
          {formatDescriptionWithBold(project.description)}
        </div>
        
        {/* Tags */}
        <div className="project-tags">
          {project.tags.map((tag, i) => (
            <span 
              key={i} 
              className="tag"
              style={{ 
                backgroundColor: `${projectColor}15`,
                color: projectColor
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Projects() {
  const { theme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  
  // Generate project colors from theme
  const projectColors = [
    theme.primary,
    theme.secondary,
    theme.primaryLight,
    theme.gradientEnd,
  ];

  const INITIAL_DISPLAY_COUNT = 3;
  const hasMoreProjects = projects.length > INITIAL_DISPLAY_COUNT;
  const displayedProjects = showAll ? projects : projects.slice(0, INITIAL_DISPLAY_COUNT);

  const openViewer = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeViewer = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="projects section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle">
            Core projects showcasing analytics dashboards, database design, and business intelligence.
          </p>
        </motion.div>

        {/* Hero Project */}
        <HeroProject />

        {/* Other Projects Title */}
        <h3 className="other-projects-title">Other Projects & Case Studies</h3>

        {/* Projects Grid */}
        <div className="projects-grid">
          {displayedProjects.map((project, index) => {
            const projectColor = projectColors[index % projectColors.length];
            
            return (
              <ProjectCard
                key={project.id}
                project={project}
                projectColor={projectColor}
                onOpenViewer={openViewer}
              />
            );
          })}
        </div>

        {/* View More / View Less Button */}
        {hasMoreProjects && (
          <motion.div
            className="projects-toggle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <button
              className="toggle-btn"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? (
                <>
                  Show Less <FaChevronUp />
                </>
              ) : (
                <>
                  View More ({projects.length - INITIAL_DISPLAY_COUNT} more) <FaChevronDown />
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>

      {/* Lazy Loaded PDF Viewer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <Suspense fallback={
            <div className="modal-loading">
              <div className="loader-spinner"></div>
              <span>Loading viewer...</span>
            </div>
          }>
            <PDFViewerModal 
              project={selectedProject} 
              onClose={closeViewer} 
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Projects;
