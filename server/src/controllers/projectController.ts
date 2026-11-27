import { Request, Response } from 'express';
import { Project, IProject } from '../models/Project.js';
import mongoose from 'mongoose';

// High-speed fallback in-memory store if Cloud MongoDB is disconnected
let memoryStore: Record<string, any> = {
  'starter-1': {
    _id: 'starter-1',
    title: 'Modern Landing Page',
    html: '<main class=hero>\n  <div class=badge>WD Compiler 2.0</div>\n  <h1>Build Modern Web Apps.<br>Fast, Private, Real-Time.</h1>\n  <p>Live HTML, CSS and JavaScript sandbox with instant preview and integrated debugger.</p>\n  <button id=cta-btn>Get Started <span>&rarr;</span></button>\n</main>',
    css: '@import url(https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap);\n\n* { box-sizing: border-box; margin: 0; padding: 0; }\nbody {\n  font-family: DM Sans, sans-serif;\n  min-height: 100vh;\n  background: #0f0c1b;\n  color: #f5f3ff;\n  display: grid;\n  place-items: center;\n  padding: 24px;\n}\n.hero {\n  max-width: 620px;\n  text-align: center;\n}\n.badge {\n  display: inline-block;\n  padding: 6px 14px;\n  border-radius: 9999px;\n  background: rgba(139, 92, 246, 0.15);\n  border: 1px solid rgba(139, 92, 246, 0.35);\n  color: #c4b5fd;\n  font-size: 12px;\n  font-weight: 600;\n  margin-bottom: 24px;\n}\nh1 {\n  font-size: clamp(32px, 6vw, 54px);\n  font-weight: 700;\n  line-height: 1.15;\n  background: linear-gradient(135deg, #fff 40%, #c4b5fd 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin-bottom: 18px;\n}\np {\n  font-size: 16px;\n  color: #94a3b8;\n  line-height: 1.6;\n  margin-bottom: 28px;\n}\nbutton {\n  padding: 12px 28px;\n  background: #7c3aed;\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 15px;\n  cursor: pointer;\n  box-shadow: 0 10px 25px -5px rgba(124, 58, 237, 0.5);\n  transition: all 0.2s;\n}\nbutton:hover {\n  background: #6d28d9;\n  transform: translateY(-2px);\n}',
    js: "const btn = document.getElementById('cta-btn');\n\nbtn?.addEventListener('click', () => {\n  console.log('Interactive CTA clicked at: ' + new Date().toLocaleTimeString());\n  alert('Welcome to modern WD Compiler!');\n});\n\nconsole.log('Modern Landing Page initialized.');",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
};

const isMongooseReady = () => mongoose.connection.readyState === 1;

export async function getProjects(req: Request, res: Response) {
  try {
    if (isMongooseReady()) {
      const projects = await Project.find().sort({ updatedAt: -1 });
      return res.json(projects);
    }
    return res.json(Object.values(memoryStore));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getProjectById(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    if (isMongooseReady()) {
      const project = await Project.findById(id);
      if (!project) return res.status(404).json({ error: 'Project not found' });
      return res.json(project);
    }
    const mem = memoryStore[id];
    if (!mem) return res.status(404).json({ error: 'Project not found' });
    return res.json(mem);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function createProject(req: Request, res: Response) {
  try {
    const { title, html, css, js, tags } = req.body;
    if (isMongooseReady()) {
      const project = new Project({ title, html, css, js, tags });
      await project.save();
      return res.status(201).json(project);
    }
    const id = 'proj-' + Date.now();
    const newProj = {
      _id: id,
      title: title || 'Untitled Project',
      html: html || '',
      css: css || '',
      js: js || '',
      tags: tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    memoryStore[id] = newProj;
    return res.status(201).json(newProj);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateProject(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const { title, html, css, js, tags } = req.body;
    if (isMongooseReady()) {
      const project = await Project.findByIdAndUpdate(
        id,
        { title, html, css, js, tags, updatedAt: new Date() },
        { new: true }
      );
      if (!project) return res.status(404).json({ error: 'Project not found' });
      return res.json(project);
    }
    if (!memoryStore[id]) {
      return res.status(404).json({ error: 'Project not found' });
    }
    memoryStore[id] = {
      ...memoryStore[id],
      ...(title !== undefined && { title }),
      ...(html !== undefined && { html }),
      ...(css !== undefined && { css }),
      ...(js !== undefined && { js }),
      ...(tags !== undefined && { tags }),
      updatedAt: new Date().toISOString()
    };
    return res.json(memoryStore[id]);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteProject(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    if (isMongooseReady()) {
      await Project.findByIdAndDelete(id);
      return res.json({ success: true });
    }
    delete memoryStore[id];
    return res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function duplicateProject(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    let original: any;
    if (isMongooseReady()) {
      original = await Project.findById(id);
    } else {
      original = memoryStore[id];
    }
    if (!original) return res.status(404).json({ error: 'Project not found' });

    const copyData = {
      title: `${original.title} (Copy)`,
      html: original.html,
      css: original.css,
      js: original.js,
      tags: original.tags
    };

    if (isMongooseReady()) {
      const copy = new Project(copyData);
      await copy.save();
      return res.status(201).json(copy);
    }
    const copyId = 'proj-' + Date.now();
    const copy = {
      _id: copyId,
      ...copyData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    memoryStore[copyId] = copy;
    return res.status(201).json(copy);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
