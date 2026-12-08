import '../pages/dashBoard.css'
import BoardCard from '../components/card'

const defaultMembers = [
    { initials: 'AK', color: 'bg-blue-100-text-blue-800' },
    { initials: 'RS', color: 'bg-emerald-100-text-emerald-800' },
    { initials: 'MP', color: 'bg-amber-100-text-amber-800' }
]

const boards = [
    {
        id: 1,
        role: 'Owner',
        updatedAt: 'Updated today',
        title: 'Website redesign',
        taskCount: 12,
        members: defaultMembers
    },
    {
        id: 2,
        role: 'Owner',
        updatedAt: 'Updated yesterday',
        title: 'Mobile app launch',
        taskCount: 24,
        members: defaultMembers
    },
    {
        id: 3,
        role: 'Member',
        updatedAt: 'Updated 3 days ago',
        title: 'Marketing calendar',
        taskCount: 9,
        members: defaultMembers
    },
    {
        id: 4,
        role: 'Member',
        updatedAt: 'Updated last week',
        title: 'Hiring pipeline',
        taskCount: 7,
        members: defaultMembers
    },
    {
        id: 5,
        role: 'Owner',
        updatedAt: 'Updated last week',
        title: 'Sprint planning',
        taskCount: 18,
        members: defaultMembers
    }
]

function DashBoard(){
    return (
        <>
        <div className='body'>
            <div className='your-boards-con'>
                <div>
                    <h1>Your boards</h1>
                    <p>{boards.length} boards across your teams.</p>
                </div>
                <div>
                    <button className='create-board-btn'>Create board</button>
                </div>
            </div>
            <div className='cards-container'>
                {boards.map((board) => (
                    <BoardCard key={board.id} board={board} />
                ))}
            </div>
        </div>
        </>
    )
}
export default DashBoard