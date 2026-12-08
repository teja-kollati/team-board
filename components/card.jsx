
const BoardCard = ({ board })=>{
    return (
        <div className="board-card">
            <div className="card-header">
                <span>{board.role}</span>
                <span className="updated-time">{board.updatedAt}</span>
            </div>
            <div className="board-name-and-tasks-count">
                <h1>{board.title}</h1>
                <p>{board.taskCount} tasks</p>
            </div>
            <div className="group-member-icons">
                {board.members.map((member) => (
                    <div className="icon" key={member.initials}>{member.initials}</div>
                ))}
            </div>
        </div>
    )
}

export default BoardCard