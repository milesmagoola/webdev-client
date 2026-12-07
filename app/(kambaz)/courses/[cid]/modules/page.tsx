"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import ModulesControls from "./ModulesControls";
import {
  useModulesStore,
  type CourseModule,
} from "../../../store/modulesStore";
import * as client from "../../client";

export default function Modules() {
  const { cid } = useParams<{ cid: string }>();
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  const addModule = useModulesStore((state) => state.addModule);
  const deleteModule = useModulesStore((state) => state.deleteModule);
  const updateModule = useModulesStore((state) => state.updateModule);

  const load = async () => {
    setModules(await client.findModulesForCourse(cid));
  };
  useEffect(() => {
    load();
  }, [cid]);

  const onAddModule = async (moduleName: string) => {
    const created = await client.createModuleForCourse(cid, {
      name: moduleName,
    });
    addModule(created);
  };

  const onRemoveModule = async (moduleId: string) => {
    await client.deleteModule(moduleId);
    deleteModule(moduleId);
  };

  const onUpdateModule = async (module: CourseModule) => {
    await client.updateModule(module);
    updateModule(module);
  };

  return (
    <div className="wd-modules">
      <ModulesControls onAddModule={onAddModule} />
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules
          .filter((module) => module.course === cid)
          .map((module) => (
            <Module
              key={module._id}
              module={module}
              onRemoveModule={onRemoveModule}
              onUpdateModule={onUpdateModule}
            />
          ))}
      </ul>
    </div>
  );
}
