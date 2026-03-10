import { ScrollControls } from "@react-three/drei";
import { usePortalStore, useScrollStore } from "@stores";
import { useEffect } from "react";
import * as THREE from "three";
import { Memory } from "../../models/Memory";
import Timeline from "./Timeline";

const Work = () => {
  const isActive = usePortalStore((state) => state.activePortalId === 'work');
  const { scrollProgress, setScrollProgress } = useScrollStore();

  // Hack: If the portal is active, add the scroll event listener to the scroll
  // wrapper div. If the portal is not active, remove the scroll event listener.
  // ScrollControls doesn't work out of the box, so we have to manually handle
  // the scroll event.
  useEffect(() => {
    const handleScroll = (event: Event) => {
      const target = event.target as HTMLElement;
      const scrollTop = target.scrollTop;
      const scrollHeight = target.scrollHeight - target.clientHeight;
      const progress = Math.min(Math.max(scrollTop / scrollHeight, 0), 1);
      setScrollProgress(progress);
    };

    const findWrapper = (targetZ: string) => {
      const el = document.querySelector(`div[style*="z-index: ${targetZ}"]`) || document.querySelector(`div[style*="z-index:${targetZ}"]`);
      if (el) return el as HTMLElement;
      return Array.from(document.querySelectorAll('div')).find(d => d.style.zIndex === targetZ) as HTMLElement;
    };

    let attachedWrapper: HTMLElement | null = null;
    let mainWrapperHide: HTMLElement | null = null;

    if (isActive) {
      const t = setTimeout(() => {
        attachedWrapper = findWrapper('-1');
        mainWrapperHide = findWrapper('1');

        if (attachedWrapper) {
          setScrollProgress(0);
          attachedWrapper.addEventListener('scroll', handleScroll);
          attachedWrapper.style.zIndex = '1';
        }
        if (mainWrapperHide) {
          mainWrapperHide.style.zIndex = '-1';
        }
      }, 100);

      return () => {
        clearTimeout(t);
        if (attachedWrapper) {
          attachedWrapper.scrollTo({ top: 0, behavior: 'smooth' });
          setScrollProgress(0);
          attachedWrapper.removeEventListener('scroll', handleScroll);
          attachedWrapper.style.zIndex = '-1';
        }
        if (mainWrapperHide) {
          mainWrapperHide.style.zIndex = '1';
        }
      };
    }
  }, [isActive, setScrollProgress]);

  return (
    <group>
      <mesh receiveShadow>
        <planeGeometry args={[4, 4, 1]} />
        <shadowMaterial opacity={0.1} />
      </mesh>
      <ScrollControls style={{ zIndex: -1}} pages={2} maxSpeed={0.4}>
        <Memory scale={new THREE.Vector3(5, 5, 5)} position={new THREE.Vector3(0, -6, 1)}/>
        <Timeline progress={isActive ? scrollProgress : 0} />
      </ScrollControls>
    </group>
  );
};

export default Work;