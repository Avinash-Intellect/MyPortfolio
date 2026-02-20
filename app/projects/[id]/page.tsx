import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return projects.map((project) => ({
        id: project.id.toString(),
    }));
}

export default async function ProjectPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const project = projects.find((p) => p.id.toString() === params.id);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#140518] text-white pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                {/* Header Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    <div className="relative h-[300px] lg:h-[400px] rounded-2xl overflow-hidden border border-white/10">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-purple-600">
                            {project.title}
                        </h1>
                        <p className="text-xl text-white/80 mb-8 leading-relaxed">
                            {project.description}
                        </p>
                        <div className="flex gap-4">
                            {project.demoLink && (
                                <Link href={project.demoLink} target="_blank">
                                    <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors">
                                        Live Demo
                                    </button>
                                </Link>
                            )}
                            {project.githubLink && (
                                <Link href={project.githubLink} target="_blank">
                                    <button className="px-8 py-3 border border-white/20 hover:bg-white/10 text-white font-semibold rounded-full transition-colors">
                                        Explore Code
                                    </button>
                                </Link>
                            )}
                            {!project.demoLink && !project.githubLink && (
                                <button className="px-8 py-3 border border-white/20 text-white/50 font-semibold rounded-full cursor-not-allowed">
                                    Links Coming Soon
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Problem & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                    <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold mb-4 text-orange-400">Problem</h2>
                        <p className="text-white/80 leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold mb-4 text-purple-400">Solution</h2>
                        <p className="text-white/80 leading-relaxed">{project.solution}</p>
                    </div>
                </div>

                {/* Features */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {project.features.map((feature, index) => (
                            <div key={index} className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-colors">
                                <p className="font-semibold text-center">{feature}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Architecture Diagram */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold mb-8">Architecture Diagram</h2>
                    {project.diagram ? (
                        <div className="relative w-full h-[300px] md:h-[500px] rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                            <Image
                                src={project.diagram}
                                alt={`${project.title} Architecture`}
                                fill
                                className="object-contain" // Use object-contain to show full diagram without cropping
                            />
                        </div>
                    ) : (
                        <div className="w-full h-[400px] rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-white/30">
                            <p>Architecture Diagram Visualization</p>
                        </div>
                    )}
                </div>

                {/* Tech Stack */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold mb-8">Tech Stack</h2>
                    <div className="flex flex-wrap gap-4">
                        {project.techStack.map((tech, index) => (
                            <span key={index} className="px-6 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-medium">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Demo Section */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold mb-8">Demo</h2>
                    {project.video ? (
                        <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                            {project.video.endsWith('.mp4') ? (
                                <video
                                    src={project.video}
                                    controls
                                    className="w-full h-full object-contain"
                                >
                                    Your browser does not support the video tag.
                                </video>
                            ) : (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={project.video}
                                    title="YouTube video player"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                ></iframe>
                            )}
                        </div>
                    ) : (
                        <div className="w-full aspect-video rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-white/30">
                            {/* Placeholder for video/embed */}
                            <p>Video Demo Placeholder</p>
                        </div>
                    )}
                </div>

                {/* Challenges & Results */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold mb-4">Challenges & Learnings</h2>
                        <p className="text-white/80 leading-relaxed">{project.challenges}</p>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold mb-4">Results</h2>
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20">
                            <p className="text-lg text-green-200 leading-relaxed">{project.results}</p>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex justify-center gap-6 mt-12 pt-12 border-t border-white/10">
                    <Link href="/">
                        <button className="px-8 py-3 border border-white/20 hover:bg-white/10 text-white font-semibold rounded-full transition-colors">
                            Back to Home
                        </button>
                    </Link>
                    {project.demoLink && (
                        <Link href={project.demoLink} target="_blank">
                            <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors">
                                Live Demo
                            </button>
                        </Link>
                    )}
                </div>
            </div>
        </main>
    );
}
