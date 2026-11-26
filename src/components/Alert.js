import PropTypes from "prop-types";
import './Alert.css';

function Alert({ 
    children,
}) {
    return (
        <div
            className="alert-component visible"
        >
            {children}
        </div>
    );
}

Alert.propTypes = {
    children: PropTypes.node.isRequired,
};

export default Alert;