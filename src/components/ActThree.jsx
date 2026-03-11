import { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import Particles from './Particles'
import { useStore } from '../store'

export const PLANETS = [
  {
    id: 'azure-synapse',
    name: 'Azure Synapse',
    subtitle: 'Serverless SQL Pool',
    color: '#00ccff',
    radius: 10,
    speed: 0.18,
    size: 0.9,
    offset: 0,
    texture: '/textures/neptune.jpg',
    description: 'Azure Synapse Analytics provides a unified experience for ingesting, exploring, and analyzing data at scale using serverless or provisioned resources. The Serverless SQL Pool enables on-demand querying over data lake files without infrastructure management.',
    videoUrl: 'https://www.youtube.com/embed/xLdIuHCOp9k',
    details: [
      'On-demand SQL queries over Parquet/CSV files in ADLS',
      'No infrastructure provisioning required',
      'Pay-per-query cost model reduces expenses',
      'OPENROWSET for direct file access',
      'External tables for structured views over raw data',
      'Integrated with Azure AD for security',
    ],
  },
  {
    id: 'data-factory',
    name: 'Azure Data Factory',
    subtitle: 'Orchestration Engine',
    color: '#7fffaa',
    radius: 12,
    speed: 0.14,
    size: 0.85,
    offset: Math.PI / 6,
    texture: '/textures/jupiter.jpg',
    description: 'Azure Data Factory is a cloud-based ETL and data integration service. It orchestrates data movement and transformation across diverse data stores using a visual pipeline designer with 90+ built-in connectors.',
    videoUrl: 'https://www.youtube.com/embed/EpDkxTHAhOs',
    details: [
      'Pipeline orchestration for ETL/ELT workflows',
      'Triggers: schedule, tumbling window, event-based',
      'Mapping Dataflows for code-free transformations',
      'Integration runtime for hybrid data movement',
      'Parameterized pipelines for reusability',
      'Git integration for version control',
    ],
  },
  {
    id: 'dataverse',
    name: 'Dataverse',
    subtitle: 'Source System',
    color: '#00aaff',
    radius: 14,
    speed: 0.11,
    size: 0.8,
    offset: Math.PI / 3,
    texture: '/textures/earth.jpg',
    description: 'Microsoft Dataverse is the underlying data platform for Power Platform and Dynamics 365. It provides a secure, compliant, and scalable data store with rich metadata, business logic, and integration capabilities.',
    videoUrl: 'https://www.youtube.com/embed/iSKVxx_ghbw',
    details: [
      'Primary source system for business data',
      'Parquet export for bulk data extraction',
      'Change tracking for incremental loads',
      'Rich metadata and relationship modeling',
      'Row-level security and field-level encryption',
      'API and event-driven integration options',
    ],
  },
  {
    id: 'adls-gen2',
    name: 'ADLS Gen2',
    subtitle: 'Curated Data Lake',
    color: '#88ddff',
    radius: 11,
    speed: 0.16,
    size: 0.75,
    offset: Math.PI / 2,
    texture: '/textures/uranus.jpg',
    description: 'Azure Data Lake Storage Gen2 provides a hierarchical namespace on top of Azure Blob Storage, optimized for big data analytics workloads. The curated zone stores validated, transformed data ready for consumption.',
    videoUrl: 'https://www.youtube.com/embed/2uSkjBEwwq0',
    details: [
      'Hierarchical namespace for efficient data organization',
      'Curated zone with clean, validated datasets',
      'Parquet format for columnar storage efficiency',
      'RBAC and ACL-based access control',
      'Lifecycle management policies',
      'Integration with Synapse and Data Factory',
    ],
  },
  {
    id: 'azure-devops',
    name: 'Azure DevOps',
    subtitle: 'CI/CD Pipelines',
    color: '#aaffcc',
    radius: 16,
    speed: 0.09,
    size: 0.7,
    offset: (2 * Math.PI) / 3,
    texture: '/textures/mercury.jpg',
    description: 'Azure DevOps provides a complete set of development tools for planning, developing, testing, and deploying data platform components with continuous integration and deployment pipelines.',
    videoUrl: 'https://www.youtube.com/embed/JfKL4utfFF0',
    details: [
      'YAML pipelines for infrastructure as code',
      'Automated deployment of ADF pipelines',
      'Synapse workspace deployment via CI/CD',
      'Branch policies and pull request workflows',
      'Release gates and approval workflows',
      'Artifact management for deployment packages',
    ],
  },
  {
    id: 'data-mesh',
    name: 'Data Mesh',
    subtitle: 'Domain Architecture',
    color: '#00ffaa',
    radius: 18,
    speed: 0.07,
    size: 1.1,
    offset: (5 * Math.PI) / 6,
    texture: '/textures/saturn.jpg',
    description: 'Data Mesh is a decentralized data architecture paradigm where domain teams own their data products end-to-end. It shifts from centralized data lakes to federated, domain-oriented ownership with self-serve infrastructure.',
    videoUrl: 'https://www.youtube.com/embed/_bmYXWCxF_Q',
    details: [
      'Domain-oriented data ownership',
      'Data as a product mindset',
      'Self-serve data infrastructure platform',
      'Federated computational governance',
      'Decoupled domain pipelines',
      'Standardized data contracts between domains',
    ],
  },
  {
    id: 'mapping-dataflows',
    name: 'Mapping Dataflows',
    subtitle: 'ETL Transformations',
    color: '#66ddff',
    radius: 13,
    speed: 0.13,
    size: 0.8,
    offset: Math.PI,
    texture: '/textures/venus.jpg',
    description: 'Synapse Mapping Dataflows provide a visual, code-free environment for building complex data transformations. They execute on Spark clusters and support SCD Type 2, lookups, conditional splits, and more.',
    videoUrl: 'https://www.youtube.com/embed/EpDkxTHAhOs',
    details: [
      'Visual drag-and-drop transformation design',
      'SCD Type 2 with surrogate key generation',
      'Source transformations rebuilt for Serverless SQL',
      'Parameterized for multi-environment deployment',
      'Debug mode for iterative development',
      'Optimized Spark execution engine',
    ],
  },
  {
    id: 'row-validation',
    name: 'Row Count Validation',
    subtitle: 'Quality Framework',
    color: '#44ffbb',
    radius: 15,
    speed: 0.1,
    size: 0.7,
    offset: (7 * Math.PI) / 6,
    texture: '/textures/moon.jpg',
    description: 'The Row Count Validation Framework is a custom-built data quality layer that ensures pipeline integrity by comparing source and destination row counts at every stage of the ETL process.',
    videoUrl: 'https://www.youtube.com/embed/GhQdlKFylqk',
    details: [
      'Automated source-to-target row count comparison',
      'Stage-by-stage validation checkpoints',
      'Alert notifications on count mismatches',
      'Historical validation audit trail',
      'Configurable tolerance thresholds',
      'Integration with ADF pipeline activities',
    ],
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    subtitle: 'Analytics & Reporting',
    color: '#f2c811',
    radius: 17,
    speed: 0.08,
    size: 0.85,
    offset: (4 * Math.PI) / 3,
    texture: '/textures/mars.jpg',
    description: 'Power BI is a business analytics platform that delivers interactive visualizations and self-service BI capabilities. It connects to the curated data lake for real-time dashboards and ad-hoc analysis.',
    videoUrl: 'https://www.youtube.com/embed/cN8AO3_vmlY',
    details: [
      'DirectQuery to Serverless SQL endpoints',
      'Paginated reports for operational reporting',
      'Row-level security aligned with data domains',
      'Dataflow integration for self-serve prep',
      'Deployment pipelines for dev/test/prod',
      'Embedded analytics for external users',
    ],
  },
  {
    id: 'purview',
    name: 'Microsoft Purview',
    subtitle: 'Data Governance',
    color: '#b366ff',
    radius: 19,
    speed: 0.06,
    size: 0.75,
    offset: (3 * Math.PI) / 2,
    texture: '/textures/neptune.jpg',
    description: 'Microsoft Purview provides unified data governance across your entire data estate. It automates data discovery, classification, and lineage tracking to ensure compliance and trust in your data.',
    videoUrl: 'https://www.youtube.com/embed/yajTwkAPN6Q',
    details: [
      'Automated data discovery and classification',
      'End-to-end data lineage visualization',
      'Business glossary for consistent terminology',
      'Sensitivity labels and data protection',
      'Cross-platform scanning (ADLS, Synapse, SQL)',
      'Data access policies and compliance reporting',
    ],
  },
  {
    id: 'key-vault',
    name: 'Azure Key Vault',
    subtitle: 'Secrets Management',
    color: '#ff6699',
    radius: 11.5,
    speed: 0.15,
    size: 0.6,
    offset: (5 * Math.PI) / 3,
    texture: '/textures/mercury.jpg',
    description: 'Azure Key Vault securely stores and manages secrets, keys, and certificates used by data pipelines and services. It centralizes secret management and enables rotation without code changes.',
    videoUrl: 'https://www.youtube.com/embed/PgujSug1ZbI',
    details: [
      'Centralized secret storage for all pipelines',
      'Managed identities for passwordless access',
      'Automatic key and secret rotation',
      'Access policies per service principal',
      'Audit logging for compliance',
      'Integration with ADF linked services',
    ],
  },
  {
    id: 'external-tables',
    name: 'External Tables',
    subtitle: 'Serverless SQL Views',
    color: '#33cccc',
    radius: 13.5,
    speed: 0.12,
    size: 0.7,
    offset: (11 * Math.PI) / 6,
    texture: '/textures/uranus.jpg',
    description: 'External Tables in Serverless SQL provide a structured SQL interface over raw data lake files. They replaced Delta Lake staging, enabling direct querying without data movement or duplication.',
    videoUrl: 'https://www.youtube.com/embed/YHebBtyGAeI',
    details: [
      'SQL views over Parquet files in ADLS',
      'Replaced Delta Lake staging layer',
      'No data duplication or movement required',
      'Schema enforcement and type mapping',
      'OPENROWSET-based for flexible access',
      'Significant cost reduction vs provisioned pools',
    ],
  },
]

function CentralStar() {
  const ref = useRef()
  const glow1 = useRef()
  const texture = useTexture('/textures/sun.jpg')

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.05
      const pulse = 1 + 0.03 * Math.sin(clock.elapsedTime * 1.5)
      ref.current.scale.setScalar(pulse)
    }
    if (glow1.current) {
      glow1.current.material.opacity = 0.08 + 0.03 * Math.sin(clock.elapsedTime * 2)
    }
  })

  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[1.8, 48, 48]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      <mesh ref={glow1}>
        <sphereGeometry args={[2.8, 24, 24]} />
        <meshBasicMaterial color="#ffaa44" transparent opacity={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[4, 16, 16]} />
        <meshBasicMaterial color="#ff8800" transparent opacity={0.025} />
      </mesh>
      <pointLight color="#ffffff" intensity={5} distance={45} />
      <pointLight color="#ffaa44" intensity={3} distance={25} />
    </group>
  )
}

function OrbitPath({ radius }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.012, 8, 128]} />
      <meshBasicMaterial color="#4488aa" transparent opacity={0.05} />
    </mesh>
  )
}

function TexturedPlanet({ planet }) {
  const groupRef = useRef()
  const meshRef = useRef()
  const worldPos = useRef(new THREE.Vector3())
  const frozenPos = useRef(null)
  const selectedPlanet = useStore((s) => s.selectedPlanet)
  const selectPlanet = useStore((s) => s.selectPlanet)
  const progress = useStore((s) => s.progress)

  const texture = useTexture(planet.texture)

  const isSelected = selectedPlanet === planet.id
  const showLabels = progress >= 0.45 && progress < 0.82 && !selectedPlanet

  useFrame(({ clock }) => {
    if (!groupRef.current) return

    if (isSelected) {
      if (!frozenPos.current) {
        frozenPos.current = groupRef.current.position.clone()
      }
      groupRef.current.position.y = frozenPos.current.y + Math.sin(clock.elapsedTime * 1.5) * 0.1
    } else {
      frozenPos.current = null
      const t = clock.elapsedTime * planet.speed + planet.offset
      groupRef.current.position.x = Math.cos(t) * planet.radius
      groupRef.current.position.z = Math.sin(t) * planet.radius
      groupRef.current.position.y = Math.sin(t * 0.5 + planet.offset) * 1.2
    }

    groupRef.current.getWorldPosition(worldPos.current)

    // Rotate planet on its axis
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003
      if (isSelected) {
        const s = planet.size * (1 + 0.05 * Math.sin(clock.elapsedTime * 2))
        meshRef.current.scale.setScalar(s)
      } else {
        meshRef.current.scale.setScalar(planet.size)
      }
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    // Only allow clicks when paused in Act III (orbit mode or already focusing)
    const { orbitMode, cameraOverride, playing } = useStore.getState()
    if (!orbitMode && !cameraOverride && playing) return
    selectPlanet(planet.id, worldPos.current.toArray())
  }

  const dimmed = selectedPlanet && !isSelected

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => { document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { document.body.style.cursor = 'default' }}
      >
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.7}
          metalness={0.1}
          emissive={planet.color}
          emissiveIntensity={isSelected ? 0.3 : 0.08}
          transparent={dimmed}
          opacity={dimmed ? 0.5 : 1}
        />
      </mesh>
      {/* Atmosphere glow */}
      <mesh scale={planet.size * 1.15}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshBasicMaterial
          color={planet.color}
          transparent
          opacity={isSelected ? 0.12 : 0.04}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Selection ring */}
      {isSelected && (
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={planet.size * 1.6}>
          <torusGeometry args={[1, 0.02, 8, 64]} />
          <meshBasicMaterial color={planet.color} transparent opacity={0.4} />
        </mesh>
      )}
      <pointLight color={planet.color} intensity={isSelected ? 1.5 : 0.5} distance={5} />
      {showLabels && (
        <Html position={[0, planet.size + 0.5, 0]} center distanceFactor={20} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <div className="font-body font-semibold" style={{ fontSize: '9px', color: planet.color, textShadow: `0 0 6px ${planet.color}`, opacity: 0.9 }}>
            {planet.name}
          </div>
        </Html>
      )}
    </group>
  )
}

function BluePlanet() {
  const ref = useRef()
  const cloudRef = useRef()
  const texture = useTexture('/textures/earth.jpg')
  const cloudTexture = useTexture('/textures/earth_clouds.jpg')

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.02
    if (cloudRef.current) cloudRef.current.rotation.y = clock.elapsedTime * 0.035
  })

  return (
    <group position={[-25, -8, -35]}>
      <mesh ref={ref}>
        <sphereGeometry args={[10, 64, 64]} />
        <meshStandardMaterial map={texture} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh ref={cloudRef}>
        <sphereGeometry args={[10.15, 48, 48]} />
        <meshStandardMaterial
          map={cloudTexture}
          transparent
          opacity={0.25}
          roughness={0.8}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[10.5, 28, 28]} />
        <meshBasicMaterial color="#00aaff" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
    </group>
  )
}

function LensFlare() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.scale.setScalar(0.8 + 0.2 * Math.sin(clock.elapsedTime * 1.5))
    }
  })
  return (
    <group ref={ref} position={[0, 18, -20]}>
      <pointLight intensity={4} color="#ffffff" distance={50} />
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2, 12, 12]} />
        <meshBasicMaterial color="#aaddff" transparent opacity={0.08} />
      </mesh>
    </group>
  )
}

const uniqueRadii = [...new Set(PLANETS.map((p) => p.radius))].sort((a, b) => a - b)

export default function ActThree() {
  return (
    <group position={[0, 0, -130]}>
      <Suspense fallback={null}>
        <CentralStar />
      </Suspense>

      {uniqueRadii.map((r) => (
        <OrbitPath key={r} radius={r} />
      ))}

      {PLANETS.map((planet) => (
        <Suspense key={planet.id} fallback={null}>
          <TexturedPlanet planet={planet} />
        </Suspense>
      ))}

      <Suspense fallback={null}>
        <BluePlanet />
      </Suspense>
      <LensFlare />

      <Particles count={600} color="#00ccff" size={0.012} spread={50} speed={0.002} opacity={0.3} />

      <ambientLight intensity={0.4} color="#0066aa" />
      <directionalLight position={[10, 15, 10]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-8, 5, -5]} intensity={0.4} color="#0088ff" />
    </group>
  )
}
