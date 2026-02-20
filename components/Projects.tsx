import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";

export default function Projects() {
    return (
        <section className="relative z-20 py-32 px-6 md:px-12 w-full max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-16 text-center">Selected Works</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="group relative h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md transition-all hover:bg-white/10 hover:border-orange-500/50"
                    >
                        {/* Background Image */}
                        <div className="absolute inset-0 z-0">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover opacity-60 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-40"
                            />
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 flex flex-col justify-end">
                            <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                            <p className="text-white/70">{project.description}</p>
                            <Link href={`/projects/${project.id}`}>
                                <button className="mt-4 px-6 py-2 bg-gradient-to-r from-orange-500 to-purple-600 text-white rounded-full w-fit backdrop-blur-sm transition-opacity opacity-90 hover:opacity-100 cursor-pointer">
                                    View Case Study
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
