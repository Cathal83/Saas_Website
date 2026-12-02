const BenefitTile = ({ benefit }) => {
    const { icon, title, description } = benefit;
  
    return (
        <div className="next-benefit-tile">
            <div className="next-benefit-tile-icon">
                <img src={icon} alt={title} />
            </div>
            <div className="next-benefit-tile-content">
                <h3 className="next-benefit-tile-title">{title}</h3>
                <p className="next-benefit-tile-description">{description}</p>
            </div>
        </div>
    );
}   

export default BenefitTile;