import { useState } from "react";

type Node = {
    name: string;
    nodes?: Node[];
};

const nodes: Node[] = [
    {
        name: "Home",
        nodes: [
            {
                name: "Movies",
                nodes: [
                    {
                        name: "Action",
                        nodes: [
                            {
                                name: "2000s",
                                nodes: [
                                    { name: "Gladiator.mp4" },
                                    { name: "The-Dark-Knight.mp4" },
                                    { name: "300.mp4" },
                                    { name: "Casino-Royale.mp4" }
                                ],
                            },
                            {
                                name: "2010s",
                                nodes: [
                                    { name: "Inception.mp4" },
                                    { name: "Mad-Max-Fury-Road.mp4" },
                                    { name: "John-Wick.mp4" }
                                ],
                            },
                        ],
                    },
                    {
                        name: "Comedy",
                        nodes: [
                            {
                                name: "2000s",
                                nodes: [
                                    { name: "Superbad.mp4" },
                                    { name: "Step-Brothers.mp4" },
                                    { name: "Anchorman.mp4" }
                                ],
                            },
                            {
                                name: "2010s",
                                nodes: [
                                    { name: "The-Hangover.mp4" },
                                    { name: "21-Jump-Street.mp4" },
                                    { name: "Crazy-Rich-Asians.mp4" }
                                ],
                            },
                        ],
                    },
                    {
                        name: "Drama",
                        nodes: [
                            {
                                name: "2000s",
                                nodes: [
                                    { name: "American-Beauty.mp4" },
                                    { name: "There-Will-Be-Blood.mp4" },
                                    { name: "No-Country-for-Old-Men.mp4" }
                                ],
                            },
                            {
                                name: "2010s",
                                nodes: [
                                    { name: "The-Social-Network.mp4" },
                                    { name: "Whiplash.mp4" },
                                    { name: "Parasite.mp4" }
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                name: "Music",
                nodes: [
                    {
                        name: "Rock",
                        nodes: [
                            { name: "Nirvana - Smells-Like-Teen-Spirit.mp3" },
                            { name: "LinkinPark - In-The-End.mp3" },
                            { name: "ACDC - Thunderstruck.mp3" }
                        ],
                    },
                    {
                        name: "Classical",
                        nodes: [
                            { name: "Beethoven - Symphony-9.mp3" },
                            { name: "Mozart - Requiem.mp3" },
                            { name: "Bach - Toccata-and-Fugue.mp3" }
                        ],
                    },
                    {
                        name: "Pop",
                        nodes: [
                            { name: "Michael-Jackson - Thriller.mp3" },
                            { name: "Madonna - Like-A-Prayer.mp3" },
                            { name: "Taylor-Swift - Shake-It-Off.mp3" }
                        ],
                    },
                ],
            },
            {
                name: "Pictures",
                nodes: [
                    {
                        name: "Vacations",
                        nodes: [
                            { name: "Paris.jpg" },
                            { name: "NewYork.png" },
                            { name: "Tokyo.jpeg" }
                        ],
                    },
                    {
                        name: "Family",
                        nodes: [
                            { name: "Birthday.png" },
                            { name: "Wedding.jpg" },
                            { name: "Graduation.jpeg" }
                        ],
                    },
                ],
            },
            {
                name: "Documents",
                nodes: [
                    { name: "Resume.pdf" },
                    { name: "Project-Proposal.docx" },
                    { name: "Notes.txt" },
                    { name: "Invoice.xlsx" },
                ],
            },
            {
                name: "Downloads",
                nodes: [
                    {
                        name: "Software",
                        nodes: [
                            { name: "VSCode-Setup.exe" },
                            { name: "NodeInstaller.msi" },
                            { name: "Git-Setup.exe" }
                        ],
                    },
                    {
                        name: "Archives",
                        nodes: [
                            { name: "Backup.zip" },
                            { name: "Old-Photos.rar" },
                            { name: "Music-Pack.zip" }
                        ],
                    },
                ],
            },
            { name: "Passwords.txt" },
            { name: "Resume.pdf" },
        ],
    }
];


export default function Filetree() {

    return (
        <ul>
            {
                nodes.map((node) => (
                    <File
                        key={node.name}
                        node={node}
                    />
                ))
            }
        </ul>
    )
}

const File = ({ node }: { node: Node }) => {
    const [open, setOpen] = useState<boolean>(false);

    return (
        <li>
            <span className="inline-flex items-center gap-1 py-0.5 px-2 text-sm cursor-pointer">
                {
                    node.nodes && (
                        <i
                            role="button"
                            onClick={() => setOpen(!open)}
                            className={`ri-arrow-drop-right-line ${open && "rotate-90"}`}
                        />
                    )
                }

                {
                    node.nodes ? (
                        !open ? <i className="ri-folder-fill text-gray-800" /> : <i className="ri-folder-5-fill text-gray-800" />
                    ) : (
                        <i className="ri-file-video-fill text-gray-800 pl-1" />
                    )
                }

                {node.name}
            </span>

            {
                open && (
                    <ul className="pl-4 text-sm">
                        {
                            node.nodes?.map((node) => (
                                <File key={node.name} node={node} />
                            ))
                        }
                    </ul>
                )
            }
        </li>
    )
}