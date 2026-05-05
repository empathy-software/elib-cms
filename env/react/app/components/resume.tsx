import { type ReactNode, useMemo } from 'react';
import type { Content, ConfigObject, User } from '~/types/cms';
import { DateTime } from 'luxon';
import { RichHtml } from '~/misc/html';

type Props = {
    data: Content;
    config: ConfigObject;
    user: User;
};

export function GradientOverlay({ children }: { children: ReactNode }) {
    return (
        <div
            className="
        fixed
        inset-0
        z-25
        pointer-events-none
        flex justify-end
        flex-col
        bg-gradient-to-b
        from-transparent
        via-transparent
        to-yellow-300
    ">
            <div className="
        {/*bg-yellow-300*/}
        pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pointer-events-auto w-full flex items-center justify-center text-slate-900 z-50 h-20">
                {children}
            </div>
        </div>
    );
}


export function Resume({ data, config}: Props) {

    const isLoggedIn = true;
    
    return (
        <>
            {!isLoggedIn && (
                <GradientOverlay>
                    <h4>
                        <a
                            className=" text-slate-900 font-semibold"
                            href={`${config.proto}://${config.host}/user/login`}
                        >
                            Sign in
                        </a>{' '}
                        to view
                    </h4>
                </GradientOverlay>
            )}
            <main
                className={`${!isLoggedIn ? 'relative z-10 select-none pointer-events-none' : ''}`}
            >
                <h1 className="text-center mb-10 text-3xl md:text">
                    {data?.heading?.heading}
                </h1>
                <ul className="flex flex-wrap text-sm">
                    {data?.contact?.map((item, index) => (
                        <li key={index} className="w-1/2 text-center mt-6 mb-6">
                            <p>{item.label}</p>
                            <p
                                className={`font-bold ${item.redacted ? 'text-slate-200' : ''}`}
                            >
                                {item.value}
                            </p>
                        </li>
                    ))}
                </ul>
                <h2 className="text-3xl">Profile</h2>
                <div
                    className="statement"
                    dangerouslySetInnerHTML={{ __html: data?.statement?.body as string }}
                />
                <h2 className="text-3xl">Technical Skills</h2>
                <div>
                    {data?.skills?.body &&
                        RichHtml({ html: data?.skills?.body as string })}
                </div>
                <h2 className="text-3xl">Certifications</h2>
                <ul>
                    {data?.certs?.map((item, index) => {
                        let stamp = DateTime.fromISO(item.stamp).toFormat('MM/yyyy');
                        return (
                            <li key={index} className="flex mt-6">
                                <div className="flex-1">
                                    <p className="font-bold">{item.title}</p>
                                    <p>{item.value}</p>
                                </div>
                                <div className="w-2/8 text-right">
                                    <p className="date">{stamp}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
                <h2 className="text-3xl">Professional Experience</h2>
                {data?.experience?.map((item, index) => {
                    return (
                        <div key={index}>
                            <div className="flex mt-6">
                                <div className="flex-1">
                                    <p className="font-bold">{item.company}</p>
                                    <p>{item.title}</p>
                                </div>
                                <div className="w-2/8 text-right">
                                    <p className="date">{item.date}</p>
                                </div>
                            </div>
                            <div
                                className="exp-points"
                                dangerouslySetInnerHTML={{ __html: item.points }}
                            />
                        </div>
                    );
                })}
                <h2 className="text-3xl">Education</h2>
                <ul>
                    {data?.education?.map((item, index) => (
                        <li key={index}>
                            <div className="flex">
                                <p className="m-3 w-1/3">{item.label}</p>
                                <p className="m-3 w-1/3">{item.title}</p>
                                <p className="m-3 w-1/3 text-right date">{item.date}</p>
                            </div>
                        </li>
                    ))}
                </ul>
                <h2 className="text-3xl">Interests</h2>
                <div
                    dangerouslySetInnerHTML={{ __html: data?.interests?.body as string }}
                />
            </main>
        </>
    );
}
