import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const ApplicationsSkeleton = () => {
    return (
        <SkeletonTheme baseColor='#dce5ed' highlightColor='#f0f7fc'>
            <tr className='p-0 m-0 border-b border-gray-200'>
                <td className="px-4 min-w-40"><p className='w-3/4'><Skeleton /></p></td>
                <td className="flex items-center min-w-40 gap-3 px-4 py-3.5">
                    <p>
                        <Skeleton width={35} height={35} />
                    </p>
                    <div className='w-full'>
                        <p className='w-1/2'>
                            <Skeleton />
                        </p>
                        <p className='w-3/4'>
                            <Skeleton height={10} />
                        </p>
                    </div>
                </td>
                <td>
                    <p className='w-3/4'><Skeleton /></p>
                </td>
                <td className="px-4">
                    <p className="w-1/2 mx-auto">
                        <Skeleton />
                    </p>
                </td>
                <td className="px-4">
                    <p className='w-3/4'>
                        <Skeleton />
                    </p>
                </td>
                <td className="px-4">
                    <p className='w-3/4'>
                        <Skeleton />
                    </p>
                </td>
            </tr>
        </SkeletonTheme>
    )
}

export default ApplicationsSkeleton;